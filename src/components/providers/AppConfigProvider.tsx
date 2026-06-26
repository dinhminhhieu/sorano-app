import React, { createContext, useContext, useMemo } from 'react';
import { useGetPublicSettings } from '@/hooks/features/use-system-setting.hook';
import {
  DEFAULT_APP_CONFIG,
  resolveAppConfig,
  type TAppConfig,
} from '@/config/app-config';
import { colors } from '@/theme';

const AppConfigContext = createContext<TAppConfig>(DEFAULT_APP_CONFIG);

/**
 * Tải config động từ `GET /system-settings/public` rồi cung cấp qua context.
 * KHÔNG chặn render: trong lúc tải dùng DEFAULT_APP_CONFIG, có dữ liệu thì cập nhật.
 */
export const AppConfigProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const { data } = useGetPublicSettings();
  const config = useMemo(() => resolveAppConfig(data?.data), [data]);
  return (
    <AppConfigContext.Provider value={config}>
      {children}
    </AppConfigContext.Provider>
  );
};

export const useAppConfig = () => useContext(AppConfigContext);

const HEX6 = /^#[0-9a-fA-F]{6}$/;

export const useThemeColors = () => {
  const { primaryColor } = useAppConfig();
  return useMemo(
    () => ({
      ...colors,
      primary: primaryColor,
      primarySoft: HEX6.test(primaryColor)
        ? `${primaryColor}1A`
        : colors.primarySoft,
    }),
    [primaryColor],
  );
};
