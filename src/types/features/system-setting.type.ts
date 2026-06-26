export type TSettingDataType =
  | 'STRING'
  | 'NUMBER'
  | 'BOOLEAN'
  | 'COLOR'
  | 'IMAGE'
  | 'JSON';

/** Khớp `PublicSystemSettingDto` của backend (GET /system-settings/public). */
export type TPublicSystemSetting = {
  key: string;
  value: unknown;
  dataType: TSettingDataType;
  description: string | null;
  category: string | null;
};

export type TGetPublicSettingsResponse = TPublicSystemSetting[];
