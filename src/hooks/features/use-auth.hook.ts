import { useMutation } from '@tanstack/react-query';
import { AuthService } from '@/services/auth.service';
import { useAuthStore } from '@/store/auth.store';
import type {
  TPayloadLogin,
  TPayloadRegister,
  TPayloadResendOtp,
  TPayloadVerifyOtp,
} from '@/types/features/auth.type';

export const useRegister = () =>
  useMutation({
    mutationFn: (payload: TPayloadRegister) => AuthService.register(payload),
  });

export const useResendOtp = () =>
  useMutation({
    mutationFn: (payload: TPayloadResendOtp) => AuthService.resendOtp(payload),
  });

export const useLogin = () =>
  useMutation({
    mutationFn: (payload: TPayloadLogin) => AuthService.login(payload),
    onSuccess: (res) => useAuthStore.getState().signIn(res.data),
  });

// verify-otp chỉ xác thực email (không trả token) → KHÔNG signIn ở đây;
// màn hình sẽ điều hướng sang Login. signIn chỉ gắn với login (& refresh).
export const useVerifyOtp = () =>
  useMutation({
    mutationFn: (payload: TPayloadVerifyOtp) => AuthService.verifyOtp(payload),
  });
