import React, { useEffect } from 'react';
import { LoadingView } from '@/components/ui';
import { useAuthStore } from '@/store/auth.store';

/**
 * Khôi phục phiên từ storage MỘT LẦN lúc khởi động (đọc token → set
 * isAuthenticated) trước khi render navigator. Tránh nháy màn login ở Bước 2
 * khi user đã đăng nhập từ trước.
 */
export const HydrationGate = ({ children }: { children: React.ReactNode }) => {
  const isHydrated = useAuthStore((s) => s.isHydrated);

  useEffect(() => {
    useAuthStore.getState().hydrate();
  }, []);

  if (!isHydrated) {
    return <LoadingView message="Đang khởi động..." />;
  }
  return <>{children}</>;
};
