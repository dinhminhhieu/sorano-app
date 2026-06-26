import { api } from '@/config/api/axios-client';
import { USER_ENDPOINT } from '@/config/api/end-point';
import type {
  TUpdateProfilePayload,
  TUpdateProfileResponse,
  TUser,
} from '@/types/features/user.type';

export const UserService = {
  getMe() {
    return api.get<TUser>(USER_ENDPOINT.me);
  },
  updateProfile(payload: TUpdateProfilePayload) {
    return api.patch<TUpdateProfileResponse, TUpdateProfilePayload>(
      USER_ENDPOINT.me,
      payload,
    );
  },
};
