import { colors } from '@/theme';
import type { TPublicSystemSetting } from '@/types/features/system-setting.type';

/** Key trùng với `key` của system setting bên backend. */
export const SETTING_KEYS = {
  appName: 'app_name',
  appDescription: 'app_description',
  primaryColor: 'primary_color',
  logo: 'app_logo',
  supportEmail: 'support_email',
} as const;

/** Config app sau khi resolve từ system setting (có default để không bao giờ rỗng). */
export type TAppConfig = {
  appName: string;
  appDescription: string;
  primaryColor: string;
  logoUrl: string;
  supportEmail: string;
};

export const DEFAULT_APP_CONFIG: TAppConfig = {
  appName: 'Sorano',
  appDescription:
    'Học tiếng Anh mỗi ngày — bài học, từ vựng và luyện thi gọn trong một ứng dụng.',
  primaryColor: colors.primary,
  logoUrl: '',
  supportEmail: '',
};

const HEX6 = /^#[0-9a-fA-F]{6}$/;

const asString = (v: unknown): string | undefined =>
  typeof v === 'string' && v.trim() ? v.trim() : undefined;

/** Map mảng public setting → TAppConfig, fallback default cho key thiếu/sai. */
export const resolveAppConfig = (
  settings?: TPublicSystemSetting[],
): TAppConfig => {
  if (!settings?.length) return DEFAULT_APP_CONFIG;
  const value = (key: string) =>
    settings.find((s) => s.key === key)?.value as unknown;

  const primary = asString(value(SETTING_KEYS.primaryColor));

  return {
    appName: asString(value(SETTING_KEYS.appName)) ?? DEFAULT_APP_CONFIG.appName,
    appDescription:
      asString(value(SETTING_KEYS.appDescription)) ??
      DEFAULT_APP_CONFIG.appDescription,
    primaryColor:
      primary && HEX6.test(primary)
        ? primary
        : DEFAULT_APP_CONFIG.primaryColor,
    logoUrl: asString(value(SETTING_KEYS.logo)) ?? '',
    supportEmail: asString(value(SETTING_KEYS.supportEmail)) ?? '',
  };
};
