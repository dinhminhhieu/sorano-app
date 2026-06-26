import { api } from '@/config/api/axios-client';
import { SYSTEM_SETTING_ENDPOINT } from '@/config/api/end-point';
import type { TGetPublicSettingsResponse } from '@/types/features/system-setting.type';

export const SystemSettingService = {
  getPublic() {
    return api.get<TGetPublicSettingsResponse>(SYSTEM_SETTING_ENDPOINT.public);
  },
};
