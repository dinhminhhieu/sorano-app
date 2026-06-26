export type TPayloadRegister = {
  email: string;
  password: string;
  displayName: string;
};

export type TPayloadLogin = Omit<TPayloadRegister, 'displayName'>;

export type TPayloadVerifyOtp = {
  email: string;
  otp: string;
};

export type TPayloadResendOtp = {
  email: string;
};

export type TPayloadRefreshToken = {
  refreshToken: string;
};

/** User rút gọn kèm trong response auth (login/refresh/verify-otp). */
export type TAuthUser = {
  id: string;
  email: string;
  displayName: string | null;
  role: string;
  avatarUrl: string | null;
};

/** User đầy đủ trả từ GET /auth/me (AppUser ở backend). */
export type TCurrentUser = TAuthUser & {
  isEmailVerified: boolean;
  isActive: boolean;
};

export type TAuthTokens = {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  user: TAuthUser;
};

export type TLoginResponse = TAuthTokens;
export type TRefreshTokenResponse = TAuthTokens;

// verify-otp KHÔNG trả token (chỉ xác thực email) → user phải đăng nhập sau đó.
export type TVerifyOtpResponse = {
  message: string;
  emailVerified: boolean;
};

export type TRegisterResponse = {
  message: string;
};
