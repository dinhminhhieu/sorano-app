import axios, {
  AxiosError,
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios';
import { BASE_URL, HTTP_TIMEOUT, REFRESH_TIMEOUT } from '@/config/env';
import { AUTH_ENDPOINT } from '@/config/api/end-point';
import { EMPTY } from '@/constants/common';
import { tokenStorage } from '@/lib/storage';
import { useAuthStore } from '@/store/auth.store';
import type {
  ApiErrorResponse,
  ApiSuccessResponse,
} from '@/types/base/response';
import type {
  TPayloadRefreshToken,
  TRefreshTokenResponse,
} from '@/types/features/auth.type';

const CONTENT_TYPE = 'application/json';

// Các endpoint KHÔNG auto-refresh khi 401: chính endpoint refresh + các endpoint
// public (login/register/otp). Lưu ý auth/me & auth/logout CẦN auto-refresh nên
// KHÔNG nằm trong danh sách này (tránh loại trừ kiểu includes('auth/') quá rộng).
const NO_REFRESH_PATHS = [
  AUTH_ENDPOINT.refresh,
  AUTH_ENDPOINT.login,
  AUTH_ENDPOINT.register,
  AUTH_ENDPOINT.verifyOtp,
  AUTH_ENDPOINT.resendOtp,
];

/** Lỗi chuẩn hoá ném ra từ interceptor (mọi reject đều là ApiError). */
export class ApiError extends Error {
  statusCode: number;
  errors: string[] | null;
  original?: AxiosError;

  constructor(
    payload: { message: string; statusCode: number; errors?: string[] | null },
    original?: AxiosError,
  ) {
    super(payload.message);
    this.name = 'ApiError';
    this.statusCode = payload.statusCode;
    this.errors = payload.errors ?? null;
    this.original = original;
  }
}

const axiosClient: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: HTTP_TIMEOUT,
  headers: { 'Content-Type': CONTENT_TYPE, Accept: CONTENT_TYPE },
});

// REQUEST: gắn Bearer token (async vì AsyncStorage). Mobile dùng route client
// nên KHÔNG prepend prefix `admin/` như sorano-admin.
axiosClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const token = await tokenStorage.getAccessToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(error),
);

// ── Refresh token: single-flight + hàng đợi các request 401 đồng thời ──
let isRefreshing = false;
let pendingQueue: Array<{
  resolve: (token: string) => void;
  reject: (err: unknown) => void;
}> = [];

const flushQueue = (error: unknown, token: string | null = null) => {
  pendingQueue.forEach(({ resolve, reject }) => {
    if (error || !token) reject(error);
    else resolve(token);
  });
  pendingQueue = [];
};

async function refreshAccessToken(): Promise<string> {
  const refreshToken = await tokenStorage.getRefreshToken();
  if (!refreshToken) throw new Error('No refresh token');

  const payload: TPayloadRefreshToken = { refreshToken };
  // Dùng axios "trần" (không qua axiosClient) để tránh đệ quy interceptor.
  const { data: response } = await axios.post<
    ApiSuccessResponse<TRefreshTokenResponse>
  >(`${BASE_URL}/auth/refresh`, payload, {
    headers: { 'Content-Type': CONTENT_TYPE },
    timeout: REFRESH_TIMEOUT,
  });

  await tokenStorage.setTokens(
    response.data.accessToken,
    response.data.refreshToken,
  );
  return response.data.accessToken;
}

// RESPONSE: unwrap tới envelope (response.data); chuẩn hoá lỗi; auto refresh 401.
axiosClient.interceptors.response.use(
  (response: AxiosResponse) => response.data,
  async (error: AxiosError<ApiErrorResponse>) => {
    const original = error.config as
      | (InternalAxiosRequestConfig & { _retry?: boolean })
      | undefined;

    if (!error.response || !original) {
      return Promise.reject(
        new ApiError(
          { message: error.message || 'Network error', statusCode: 0 },
          error,
        ),
      );
    }

    const { status, data } = error.response;

    const isNoRefreshPath = NO_REFRESH_PATHS.some((p) =>
      original.url?.includes(p),
    );
    if (status === 401 && !original._retry && !isNoRefreshPath) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          pendingQueue.push({
            resolve: (token) => {
              if (original.headers) {
                original.headers.Authorization = `Bearer ${token}`;
              }
              // Đánh dấu đã retry: nếu vẫn 401 sau refresh → fail nhanh,
              // không kích hoạt thêm vòng refresh mới (tránh churn).
              original._retry = true;
              resolve(axiosClient(original));
            },
            reject,
          });
        });
      }

      original._retry = true;
      isRefreshing = true;
      try {
        const newToken = await refreshAccessToken();
        flushQueue(null, newToken);
        if (original.headers) {
          original.headers.Authorization = `Bearer ${newToken}`;
        }
        return axiosClient(original);
      } catch (refreshErr) {
        flushQueue(refreshErr, null);
        // RN: không có window.location → reset phiên, navigator sẽ về màn Login.
        await useAuthStore.getState().signOut();
        return Promise.reject(
          new ApiError({ message: 'Phiên đăng nhập đã hết hạn', statusCode: 401 }, error),
        );
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(
      new ApiError(
        {
          message: data?.message || error.message || 'Request failed',
          statusCode: data?.statusCode ?? status,
          errors: data?.errors,
        },
        error,
      ),
    );
  },
);

/** Wrapper mỏng — mọi method resolve về ApiSuccessResponse<T> (lỗi đã reject). */
export const api = {
  get<T = unknown>(url: string, config?: AxiosRequestConfig) {
    return axiosClient.get<T, ApiSuccessResponse<T>>(url, config);
  },
  post<T = unknown, B = unknown>(
    url: string,
    body?: B,
    config?: AxiosRequestConfig,
  ) {
    return axiosClient.post<T, ApiSuccessResponse<T>>(
      url,
      body ?? (EMPTY.obj as B),
      config,
    );
  },
  put<T = unknown, B = unknown>(
    url: string,
    body?: B,
    config?: AxiosRequestConfig,
  ) {
    return axiosClient.put<T, ApiSuccessResponse<T>>(
      url,
      body ?? (EMPTY.obj as B),
      config,
    );
  },
  patch<T = unknown, B = unknown>(
    url: string,
    body?: B,
    config?: AxiosRequestConfig,
  ) {
    return axiosClient.patch<T, ApiSuccessResponse<T>>(
      url,
      body ?? (EMPTY.obj as B),
      config,
    );
  },
  delete<T = unknown>(url: string, config?: AxiosRequestConfig) {
    return axiosClient.delete<T, ApiSuccessResponse<T>>(url, config);
  },
};

export default axiosClient;
