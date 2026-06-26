import { useQuery } from '@tanstack/react-query';
import { SYSTEM_SETTING_QUERY_KEYS } from '@/constants/keys/query-key';
import { SystemSettingService } from '@/services/system-setting.service';

export const useGetPublicSettings = () =>
  useQuery({
    queryKey: [SYSTEM_SETTING_QUERY_KEYS.getPublicSettings],
    queryFn: () => SystemSettingService.getPublic(),
    staleTime: 1000 * 60 * 10,
    retry: 1,
  });
