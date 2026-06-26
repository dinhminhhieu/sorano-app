import { useQuery } from '@tanstack/react-query';
import { ONBOARDING_QUERY_KEYS } from '@/constants/keys/query-key';
import { OnboardingService } from '@/services/onboarding.service';

export const useGetOnboarding = () =>
  useQuery({
    queryKey: [ONBOARDING_QUERY_KEYS.getOnboarding],
    queryFn: () => OnboardingService.getList(),
    staleTime: 1000 * 60 * 5,
    retry: 1,
  });
