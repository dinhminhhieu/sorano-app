import React from 'react';
import {
  Dimensions,
  FlatList,
  Linking,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  AppButton,
  AppImage,
  AppText,
  Badge,
  Card,
  Screen,
  SectionHeader,
} from '@/components/ui';
import { useAuthStore } from '@/store/auth.store';
import {
  useGetAnnouncementUnreadCount,
  useGetBanners,
  useTrackBannerClick,
  useTrackBannerView,
} from '@/hooks/features/use-content-static.hook';
import { useGetNotificationUnreadCount } from '@/hooks/features/use-notification.hook';
import { useGetEnrollments } from '@/hooks/features/use-progress.hook';
import { useGetCourses } from '@/hooks/features/use-course.hook';
import { colors, spacing } from '@/theme';
import type { TBanner, TEnrollment } from '@/types/features';
import type { HomeStackParamList, MainTabParamList } from '@/navigation/types';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

/** Tab Home — dashboard chính sau khi login. */
export const HomeScreen = () => {
  const navigation =
    useNavigation<NativeStackNavigationProp<HomeStackParamList>>();
  const user = useAuthStore((s) => s.user);

  // Banner carousel and tracking
  const { data: banners, isLoading: bannersLoading } = useGetBanners();
  const bannerList = banners?.data ?? [];
  const trackBannerView = useTrackBannerView();
  const trackBannerClick = useTrackBannerClick();

  const viewedBannersRef = React.useRef<Set<string>>(new Set());

  const onViewableItemsChanged = React.useRef(({ viewableItems }: { viewableItems: any[] }) => {
    viewableItems.forEach((viewableItem) => {
      const banner = viewableItem.item as TBanner;
      if (banner && banner.id && !viewedBannersRef.current.has(banner.id)) {
        viewedBannersRef.current.add(banner.id);
        trackBannerView.mutate(banner.id);
      }
    });
  });

  const viewabilityConfig = React.useRef({
    viewAreaCoveragePercentThreshold: 50,
  });

  const handleBannerPress = async (banner: TBanner) => {
    trackBannerClick.mutate(banner.id);
    if (banner.link) {
      try {
        await Linking.openURL(banner.link);
      } catch (err) {
        console.error('Failed to open banner URL:', err);
      }
    }
  };

  // Featured courses
  const { data: coursesData, isLoading: coursesLoading } = useGetCourses({
    isFeatured: true,
    page: 1,
    limit: 6,
  });
  const featuredCourses = coursesData?.data.items ?? [];

  // My enrollments (in-progress)
  const { data: enrollData } = useGetEnrollments({
    status: 'IN_PROGRESS',
    page: 1,
    limit: 5,
  });
  const myEnrollments = enrollData?.data.items ?? [];

  // Notification badge
  const { data: notifCount } = useGetNotificationUnreadCount();
  const { data: annoCount } = useGetAnnouncementUnreadCount();
  const totalBadge = (notifCount?.data.unread ?? 0) + (annoCount?.data.unread ?? 0);

  return (
    <Screen>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <AppText variant="title">Xin chào{user?.displayName ? `, ${user.displayName}` : ''} 👋</AppText>
          <AppText variant="caption">Học tiếng Anh mỗi ngày cùng Sorano</AppText>
        </View>
        <TouchableOpacity
          onPress={() => navigation.navigate('Notifications')}
          style={styles.notifBtn}
          hitSlop={8}
        >
          <AppText variant="body">🔔</AppText>
          {totalBadge > 0 ? (
            <View style={styles.badgeDot}>
              <AppText variant="caption" color={colors.white} style={styles.badgeText}>
                {totalBadge > 9 ? '9+' : totalBadge}
              </AppText>
            </View>
          ) : null}
        </TouchableOpacity>
      </View>

      {/* Banner Carousel */}
      {!bannersLoading && bannerList.length > 0 && (
        <View>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={bannerList}
            keyExtractor={(item) => item.id}
            pagingEnabled
            snapToInterval={SCREEN_WIDTH - spacing.lg * 2 + spacing.sm}
            decelerationRate="fast"
            contentContainerStyle={styles.bannerList}
            onViewableItemsChanged={onViewableItemsChanged.current}
            viewabilityConfig={viewabilityConfig.current}
            renderItem={({ item }) => (
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => handleBannerPress(item)}
              >
                <AppImage
                  uri={item.mobileImageUrl ?? item.imageUrl}
                  aspectRatio={2.5}
                  style={styles.bannerImage}
                />
                {item.title ? (
                  <AppText variant="caption" weight="medium" style={styles.bannerTitle}>
                    {item.title}
                  </AppText>
                ) : null}
              </TouchableOpacity>
            )}
          />
        </View>
      )}

      {/* Continue Learning */}
      {myEnrollments.length > 0 && (
        <View style={styles.section}>
          <SectionHeader title="Tiếp tục học" />
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={myEnrollments}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.enrollList}
            renderItem={({ item }) => (
              <Card style={styles.enrollCard}>
                <AppImage
                  uri={item.course?.thumbnailUrl}
                  aspectRatio={16 / 10}
                />
                <AppText variant="body" weight="semibold" numberOfLines={1}>
                  {item.course?.title}
                </AppText>
                <View style={styles.enrollMeta}>
                  <Badge label={`${Math.round(item.progress)}%`} variant="primary" />
                </View>
              </Card>
            )}
          />
        </View>
      )}

      {/* Featured Courses */}
      {!coursesLoading && featuredCourses.length > 0 && (
        <View style={styles.section}>
          <SectionHeader title="Khóa học nổi bật" />
          {featuredCourses.map((course) => (
            <Card key={course.id} style={styles.courseCard}>
              <View style={styles.courseRow}>
                <AppImage uri={course.thumbnailUrl} aspectRatio={1} style={{ width: 64, height: 64 }} />
                <View style={styles.courseInfo}>
                  <AppText variant="body" weight="semibold" numberOfLines={1}>
                    {course.title}
                  </AppText>
                  <AppText variant="caption" numberOfLines={1}>
                    {course.subtitle}
                  </AppText>
                  <View style={styles.courseTags}>
                    {course.skill?.name ? (
                      <Badge label={course.skill.name} variant="primary" />
                    ) : null}
                    {course.difficulty?.name ? (
                      <Badge label={course.difficulty.name} variant="muted" />
                    ) : null}
                  </View>
                </View>
                <AppText variant="caption" color={colors.textMuted}>
                  {course.totalLessons} bài
                </AppText>
              </View>
            </Card>
          ))}
        </View>
      )}
    </Screen>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  headerLeft: { flex: 1, marginRight: spacing.lg },
  notifBtn: {
    position: 'relative',
    padding: spacing.sm,
    borderRadius: spacing.lg,
  },
  badgeDot: {
    position: 'absolute',
    top: -2,
    right: -2,
    backgroundColor: colors.danger,
    borderRadius: 999,
    minWidth: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  badgeText: { fontSize: 10 },
  bannerList: { paddingRight: spacing.sm },
  bannerImage: { borderRadius: spacing.lg },
  bannerTitle: { marginTop: spacing.xs, marginHorizontal: spacing.sm },
  section: { marginTop: spacing.xl },
  enrollList: { paddingRight: spacing.lg },
  enrollCard: { width: 200, marginRight: spacing.md },
  enrollMeta: { marginTop: spacing.sm },
  courseCard: { marginBottom: spacing.md },
  courseRow: { flexDirection: 'row', alignItems: 'center' },
  courseInfo: { flex: 1, marginHorizontal: spacing.md },
  courseTags: { flexDirection: 'row', gap: spacing.xs, marginTop: spacing.xs },
});
