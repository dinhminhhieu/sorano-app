import { api } from '@/config/api/axios-client';
import { AUTH_ENDPOINT } from '@/config/api/end-point';
import type {
  TCurrentUser,
  TLoginResponse,
  TPayloadLogin,
  TPayloadRefreshToken,
  TPayloadRegister,
  TPayloadResendOtp,
  TPayloadVerifyOtp,
  TRegisterResponse,
  TVerifyOtpResponse,
} from '@/types/features/auth.type';

/**
 * Skeleton service auth — đủ cho refresh/logout/getMe ở nền tảng.
 * Màn hình đăng ký/OTP/đăng nhập đầy đủ làm ở Bước 2.
 */
export const AuthService = {
  register(payload: TPayloadRegister) {
    return api.post<TRegisterResponse, TPayloadRegister>(
      AUTH_ENDPOINT.register,
      payload,
    );
  },
  verifyOtp(payload: TPayloadVerifyOtp) {
    return api.post<TVerifyOtpResponse, TPayloadVerifyOtp>(
      AUTH_ENDPOINT.verifyOtp,
      payload,
    );
  },
  resendOtp(payload: TPayloadResendOtp) {
    return api.post<TRegisterResponse, TPayloadResendOtp>(
      AUTH_ENDPOINT.resendOtp,
      payload,
    );
  },
  login(payload: TPayloadLogin) {
    return api.post<TLoginResponse, TPayloadLogin>(AUTH_ENDPOINT.login, payload);
  },
  logout(payload: TPayloadRefreshToken) {
    return api.post<unknown, TPayloadRefreshToken>(AUTH_ENDPOINT.logout, payload);
  },
  getMe() {
    return api.get<TCurrentUser>(AUTH_ENDPOINT.me);
  },
};
