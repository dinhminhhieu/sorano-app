import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { UserService } from '@/services/user.service';
import { USER_QUERY_KEYS } from '@/constants/keys/query-key';
import type { TUpdateProfilePayload } from '@/types/features/user.type';

export const useGetMe = () =>
  useQuery({
    queryKey: [USER_QUERY_KEYS.getMe],
    queryFn: () => UserService.getMe(),
    staleTime: 1000 * 60 * 5,
  });

export const useUpdateProfile = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: TUpdateProfilePayload) =>
      UserService.updateProfile(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [USER_QUERY_KEYS.getMe] });
      qc.invalidateQueries({ queryKey: [AUTH_QUERY_KEYS.getMe] });
    },
  });
};

// Re-export AUTH_QUERY_KEYS for local use
import { AUTH_QUERY_KEYS } from '@/constants/keys/query-key';
