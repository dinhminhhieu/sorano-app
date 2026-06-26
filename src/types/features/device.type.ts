import type { TDevicePlatform } from '@/types/common';

export type TDeviceToken = {
  id: string;
  token: string;
  platform: TDevicePlatform;
  deviceId?: string | null;
  deviceName?: string | null;
  appVersion?: string | null;
  osVersion?: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export type TRegisterDevicePayload = {
  token: string;
  platform: TDevicePlatform;
  deviceId?: string;
  deviceName?: string;
  appVersion?: string;
  osVersion?: string;
};
