import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { DeviceService } from '@/services/device.service';
import { DEVICE_QUERY_KEYS } from '@/constants/keys/query-key';
import type { TRegisterDevicePayload } from '@/types/features/device.type';

export const useGetMyDevices = () =>
  useQuery({
    queryKey: [DEVICE_QUERY_KEYS.getMyDevices],
    queryFn: () => DeviceService.getMyDevices(),
  });

export const useRegisterDevice = () =>
  useMutation({
    mutationFn: (payload: TRegisterDevicePayload) =>
      DeviceService.register(payload),
  });

export const useRemoveDevice = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => DeviceService.remove(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [DEVICE_QUERY_KEYS.getMyDevices] });
    },
  });
};
