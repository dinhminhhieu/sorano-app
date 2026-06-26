import React from 'react';
import { Platform } from 'react-native';
import { LoadingView } from '@/components/ui';
import { APP_VERSION } from '@/config/env';
import { useCheckAppVersion } from '@/hooks/features/use-app-version.hook';
import type { TDevicePlatform } from '@/types/features/app-version.type';
import { ForceUpdateScreen } from './components/ForceUpdateScreen';

const PLATFORM: TDevicePlatform = Platform.OS === 'ios' ? 'IOS' : 'ANDROID';

/**
 * Cổng kiểm tra phiên bản ở startup:
 * - Đang check → màn loading.
 * - mustUpdate → chặn bằng ForceUpdateScreen.
 * - Lỗi mạng → FAIL-OPEN: vẫn cho vào app (không chặn người dùng vì hạ tầng).
 */
export const VersionGate = ({ children }: { children: React.ReactNode }) => {
  const { data, isLoading, isError } = useCheckAppVersion({
    platform: PLATFORM,
    currentVersion: APP_VERSION,
  });

  if (isLoading) {
    return <LoadingView message="Đang kiểm tra phiên bản..." />;
  }

  if (!isError && data?.data.mustUpdate) {
    return <ForceUpdateScreen info={data.data} />;
  }

  return <>{children}</>;
};
