import { create } from 'zustand';
import { tokenStorage } from '@/lib/storage';
import type { TAuthTokens, TAuthUser } from '@/types/features/auth.type';

type AuthState = {
  /** Đã đọc token từ storage lúc khởi động chưa (tránh nháy màn login). */
  isHydrated: boolean;
  isAuthenticated: boolean;
  user: TAuthUser | null;

  /** Gọi 1 lần lúc app khởi động để khôi phục phiên từ storage. */
  hydrate: () => Promise<void>;
  /** Lưu token + set phiên sau khi login/verify-otp. */
  signIn: (tokens: TAuthTokens) => Promise<void>;
  /** Xoá token + reset phiên (logout hoặc refresh thất bại). */
  signOut: () => Promise<void>;
};

export const useAuthStore = create<AuthState>((set) => ({
  isHydrated: false,
  isAuthenticated: false,
  user: null,

  async hydrate() {
    const token = await tokenStorage.getAccessToken();
    set({ isAuthenticated: Boolean(token), isHydrated: true });
  },

  async signIn({ accessToken, refreshToken, user }) {
    await tokenStorage.setTokens(accessToken, refreshToken);
    set({ isAuthenticated: true, user });
  },

  async signOut() {
    await tokenStorage.clear();
    set({ isAuthenticated: false, user: null });
  },
}));
