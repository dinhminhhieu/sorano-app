import React from 'react';
import { FlatList, StyleSheet, TouchableOpacity, View } from 'react-native';
import {
  AppText,
  Badge,
  Card,
  EmptyState,
  ErrorView,
  LoadingView,
  Screen,
  SectionHeader,
} from '@/components/ui';
import { useGetNotifications, useMarkAllNotificationsRead, useMarkNotificationRead } from '@/hooks/features/use-notification.hook';
import { colors, spacing } from '@/theme';
import type { TNotification } from '@/types/features';

/** Màn thông báo in-app. */
export const NotificationsScreen = () => {
  const { data, isLoading, isError, refetch } = useGetNotifications({
    page: 1,
    limit: 30,
  });
  const notifications = data?.data.items ?? [];
  const isEmpty = notifications.length === 0 && !isLoading;

  const markRead = useMarkNotificationRead();
  const markAllRead = useMarkAllNotificationsRead();

  return (
    <Screen>
      <View style={styles.header}>
        <AppText variant="title">Thông báo</AppText>
        {notifications.some((n) => !n.isRead) && (
          <TouchableOpacity onPress={() => markAllRead.mutate()}>
            <AppText variant="caption" weight="semibold" color={colors.primary}>
              Đọc tất cả
            </AppText>
          </TouchableOpacity>
        )}
      </View>

      {isError ? (
        <ErrorView onRetry={refetch} />
      ) : isEmpty ? (
        <EmptyState title="Chưa có thông báo" />
      ) : (
        <FlatList
          data={notifications}
          keyExtractor={(item) => item.id}
          refreshing={false}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <Card
              style={[styles.notifCard, !item.isRead && styles.unread]}
            >
              <View style={styles.notifRow}>
                <AppText
                  variant="body"
                  weight={item.isRead ? 'regular' : 'semibold'}
                  numberOfLines={2}
                >
                  {item.title}
                </AppText>
                <AppText variant="caption" numberOfLines={2}>
                  {item.body}
                </AppText>
                <AppText variant="caption" color={colors.placeholder} style={styles.time}>
                  {item.createdAt}
                </AppText>
              </View>
            </Card>
          )}
        />
      )}
    </Screen>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  list: { paddingBottom: spacing.xxl },
  notifCard: { marginBottom: spacing.sm },
  unread: {
    backgroundColor: colors.primarySoft,
  },
  notifRow: { flex: 1 },
  time: { marginTop: spacing.xs },
});
