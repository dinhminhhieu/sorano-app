import { api } from '@/config/api/axios-client';
import { ONBOARDING_ENDPOINT } from '@/config/api/end-point';
import type { TGetOnboardingResponse } from '@/types/features/onboarding.type';

export const OnboardingService = {
  getList() {
    return api.get<TGetOnboardingResponse>(ONBOARDING_ENDPOINT.base);
  },
};
