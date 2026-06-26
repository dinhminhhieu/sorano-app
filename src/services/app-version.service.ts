import { api } from '@/config/api/axios-client';
import { APP_VERSION_ENDPOINT } from '@/config/api/end-point';
import type {
  TAppVersionCheck,
  TCheckAppVersionParams,
} from '@/types/features/app-version.type';

export const AppVersionService = {
  check(params: TCheckAppVersionParams) {
    return api.get<TAppVersionCheck>(APP_VERSION_ENDPOINT.check, { params });
  },
};
