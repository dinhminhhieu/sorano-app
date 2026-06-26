import React from 'react';
import { FlatList, FlatListProps, RefreshControl, View } from 'react-native';
import { LoadingView } from './LoadingView';
import { EmptyState } from './EmptyState';
import { spacing, colors } from '@/theme';

type Props<T> = Omit<
  FlatListProps<T>,
  'ListEmptyComponent' | 'ListFooterComponent' | 'refreshControl'
> & {
  isLoading?: boolean;
  isEmpty?: boolean;
  emptyMessage?: string;
  /** True = enable pull-to-refresh. */
  onRefresh?: () => void;
  isRefreshing?: boolean;
};

export function AppFlatList<T>({
  isLoading,
  isEmpty,
  emptyMessage = 'Không có dữ liệu',
  onRefresh,
  isRefreshing,
  ...flatListProps
}: Props<T>) {
  if (isLoading && isEmpty) {
    return <LoadingView />;
  }

  return (
    <FlatList
      {...flatListProps}
      refreshControl={
        onRefresh ? (
          <RefreshControl
            refreshing={!!isRefreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
          />
        ) : undefined
      }
      ListEmptyComponent={
        <View style={styles.empty}>
          <EmptyState title={emptyMessage} />
        </View>
      }
      contentContainerStyle={
        isEmpty
          ? [styles.emptyContent, flatListProps.contentContainerStyle]
          : flatListProps.contentContainerStyle
      }
    />
  );
}

const styles = {
  empty: {
    flex: 1,
    paddingVertical: spacing.xxl,
    alignItems: 'center' as const,
  },
  emptyContent: {
    flexGrow: 1,
  },
};
