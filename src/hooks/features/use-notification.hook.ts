import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  NotificationService,
  NotificationSettingService,
} from '@/services/notification.service';
import { NOTIFICATION_QUERY_KEYS } from '@/constants/keys/query-key';
import type {
  TGetNotificationsParams,
  TUpdateNotificationSettingPayload,
} from '@/types/features/notification.type';

export const useGetNotifications = (params?: TGetNotificationsParams) =>
  useQuery({
    queryKey: [NOTIFICATION_QUERY_KEYS.getList, params],
    queryFn: () => NotificationService.getList(params),
  });

export const useGetNotificationUnreadCount = () =>
  useQuery({
    queryKey: [NOTIFICATION_QUERY_KEYS.unreadCount],
    queryFn: () => NotificationService.unreadCount(),
    refetchInterval: 30_000, // poll mỗi 30s cho badge
  });

export const useMarkAllNotificationsRead = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => NotificationService.markAllRead(),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [NOTIFICATION_QUERY_KEYS.getList] });
      qc.invalidateQueries({ queryKey: [NOTIFICATION_QUERY_KEYS.unreadCount] });
    },
  });
};

export const useMarkNotificationRead = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => NotificationService.markRead(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [NOTIFICATION_QUERY_KEYS.getList] });
      qc.invalidateQueries({ queryKey: [NOTIFICATION_QUERY_KEYS.unreadCount] });
    },
  });
};

export const useGetNotificationSettings = () =>
  useQuery({
    queryKey: [NOTIFICATION_QUERY_KEYS.getSettings],
    queryFn: () => NotificationSettingService.getMine(),
  });

export const useUpdateNotificationSettings = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: TUpdateNotificationSettingPayload) =>
      NotificationSettingService.update(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [NOTIFICATION_QUERY_KEYS.getSettings] });
    },
  });
};
