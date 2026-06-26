/**
 * Envelope response thống nhất từ backend Sorano.
 * Lưu ý: axios interceptor sẽ REJECT khi success=false (ném ApiError),
 * nên giá trị resolve của `api.*` luôn là ApiSuccessResponse<T>.
 */
export interface ApiSuccessResponse<T> {
  success: true;
  statusCode: number;
  message?: string;
  data: T;
  timestamp: string;
}

export interface ApiErrorResponse {
  success: false;
  statusCode: number;
  message: string;
  errors: string[] | null;
  path: string;
  timestamp: string;
}

export type ApiResponse<TData> = ApiSuccessResponse<TData> | ApiErrorResponse;
