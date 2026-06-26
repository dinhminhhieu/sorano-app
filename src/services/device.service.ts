import { api } from '@/config/api/axios-client';
import { DEVICE_ENDPOINT } from '@/config/api/end-point';
import type {
  TDeviceToken,
  TRegisterDevicePayload,
} from '@/types/features/device.type';

export const DeviceService = {
  register(payload: TRegisterDevicePayload) {
    return api.post<TDeviceToken, TRegisterDevicePayload>(
      DEVICE_ENDPOINT.base,
      payload,
    );
  },
  getMyDevices() {
    return api.get<TDeviceToken[]>(DEVICE_ENDPOINT.base);
  },
  remove(id: string) {
    return api.delete<unknown>(DEVICE_ENDPOINT.byId(id));
  },
};
