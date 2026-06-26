import type { TBaseListParams, TPaginated } from '@/types/base';
import type { TNotificationType, TUnreadCount } from '@/types/common';

export type TNotification = {
  id: string;
  type: TNotificationType;
  title: string;
  body: string;
  imageUrl: string | null;
  data: unknown;
  isRead: boolean;
  readAt: string | null;
  createdAt: string;
};

export type TGetNotificationsParams = TBaseListParams & {
  isRead?: boolean;
};

export type TGetNotificationsResponse = TPaginated<TNotification>;

export type TNotificationSetting = {
  pushEnabled: boolean;
  emailEnabled: boolean;
  reminderEnabled: boolean;
  reminderTime: string | null;
  streakAlert: boolean;
  achievementAlert: boolean;
  promotionAlert: boolean;
  commentAlert: boolean;
  systemAlert: boolean;
  quietHoursStart: string | null;
  quietHoursEnd: string | null;
  createdAt: string;
  updatedAt: string;
};

export type TUpdateNotificationSettingPayload = Partial<
  Omit<TNotificationSetting, 'createdAt' | 'updatedAt'>
>;

export type { TUnreadCount };
