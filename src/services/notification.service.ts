import { api } from '@/config/api/axios-client';
import {
  NOTIFICATION_ENDPOINT,
  NOTIFICATION_SETTING_ENDPOINT,
} from '@/config/api/end-point';
import type {
  TGetNotificationsParams,
  TGetNotificationsResponse,
  TNotification,
  TNotificationSetting,
  TUpdateNotificationSettingPayload,
  TUnreadCount,
} from '@/types/features/notification.type';

export const NotificationService = {
  getList(params?: TGetNotificationsParams) {
    return api.get<TGetNotificationsResponse>(
      NOTIFICATION_ENDPOINT.base,
      { params },
    );
  },
  unreadCount() {
    return api.get<TUnreadCount>(NOTIFICATION_ENDPOINT.unreadCount);
  },
  markAllRead() {
    return api.patch<TUnreadCount>(NOTIFICATION_ENDPOINT.readAll);
  },
  markRead(id: string) {
    return api.patch<TUnreadCount>(NOTIFICATION_ENDPOINT.read(id));
  },
};

export const NotificationSettingService = {
  getMine() {
    return api.get<TNotificationSetting>(NOTIFICATION_SETTING_ENDPOINT.base);
  },
  update(payload: TUpdateNotificationSettingPayload) {
    return api.patch<
      TNotificationSetting,
      TUpdateNotificationSettingPayload
    >(NOTIFICATION_SETTING_ENDPOINT.base, payload);
  },
};
