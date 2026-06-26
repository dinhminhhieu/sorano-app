import { useQuery } from '@tanstack/react-query';
import { APP_VERSION_QUERY_KEYS } from '@/constants/keys/query-key';
import { AppVersionService } from '@/services/app-version.service';
import type { TCheckAppVersionParams } from '@/types/features/app-version.type';

export const useCheckAppVersion = (params: TCheckAppVersionParams) =>
  useQuery({
    queryKey: [APP_VERSION_QUERY_KEYS.checkAppVersion, params],
    queryFn: () => AppVersionService.check(params),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
