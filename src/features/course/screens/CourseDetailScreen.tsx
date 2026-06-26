import React from 'react';
import { Alert, FlatList, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useRoute } from '@react-navigation/native';
import {
  AppButton,
  AppImage,
  AppText,
  Badge,
  Card,
  ErrorView,
  LoadingView,
  Screen,
  SectionHeader,
} from '@/components/ui';
import { useEnroll, useGetEnrollments, useGetEnrollmentByCourse } from '@/hooks/features/use-progress.hook';
import { useGetCourseBySlug, useGetUnits } from '@/hooks/features/use-course.hook';
import { colors, spacing } from '@/theme';
import type { TUnit } from '@/types/features';
import { useAuthStore } from '@/store/auth.store';

/** Chi tiết 1 khóa học — thông tin + danh sách units. */
export const CourseDetailScreen = () => {
  const route = useRoute();
  // Params có thể là { courseId: string } hoặc { slug: string }
  const courseId = (route.params as { courseId?: string })?.courseId;
  const slug = (route.params as { slug?: string })?.slug;

  const { data: courseData, isLoading, isError, refetch } = useGetCourseBySlug(
    slug ?? '',
  );
  const course = courseData?.data;

  const { data: unitsData } = useGetUnits({ courseId: course?.id });
  const units = unitsData?.data.items ?? [];

  const enroll = useEnroll();

  if (isLoading) return <LoadingView message="Đang tải khóa học..." />;
  if (isError) return <ErrorView onRetry={refetch} />;

  if (!course) {
    return <Screen><AppText>Không tìm thấy khóa học</AppText></Screen>;
  }

  const handleEnroll = () => {
    enroll.mutate(
      { courseId: course.id },
      {
        onSuccess: () => Alert.alert('Thành công', 'Đã đăng ký khóa học!'),
        onError: (e) => Alert.alert('Lỗi', e.message),
      },
    );
  };

  return (
    <Screen>
      <AppImage uri={course.coverImageUrl ?? course.thumbnailUrl} aspectRatio={16 / 9} />

      <View style={styles.info}>
        <AppText variant="title">{course.title}</AppText>
        {course.subtitle ? (
          <AppText variant="body" color={colors.textSecondary}>
            {course.subtitle}
          </AppText>
        ) : null}
        {course.description ? (
          <AppText variant="caption" style={styles.desc}>
            {course.description}
          </AppText>
        ) : null}

        <View style={styles.meta}>
          {course.skill?.name ? (
            <Badge label={course.skill.name} variant="primary" />
          ) : null}
          {course.difficulty?.name ? (
            <Badge label={course.difficulty.name} variant="muted" />
          ) : null}
          <AppText variant="caption" color={colors.textMuted}>
            {course.totalLessons} bài • {course.durationMinutes} phút
          </AppText>
        </View>

        <AppButton
          title="Đăng ký học"
          onPress={handleEnroll}
          loading={enroll.isPending}
          style={styles.enrollBtn}
        />
      </View>

      <SectionHeader title={`Nội dung (${units.length} chương)`} />

      <FlatList
        data={units}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Card style={styles.unitCard}>
            <View style={styles.unitRow}>
              <AppImage uri={item.imageUrl} style={styles.unitThumb} />
              <View style={styles.unitInfo}>
                <AppText variant="body" weight="semibold">{item.title}</AppText>
                {item.description ? (
                  <AppText variant="caption" numberOfLines={2}>{item.description}</AppText>
                ) : null}
              </View>
              {item.isLocked ? (
                <AppText variant="caption">🔒</AppText>
              ) : (
                <AppText variant="caption">▶</AppText>
              )}
            </View>
          </Card>
        )}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  info: { marginTop: spacing.lg },
  desc: { marginTop: spacing.sm },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.md,
    flexWrap: 'wrap',
  },
  enrollBtn: { marginTop: spacing.xl },
  unitCard: { marginBottom: spacing.md },
  unitRow: { flexDirection: 'row', alignItems: 'center' },
  unitThumb: { width: 56, height: 56, borderRadius: spacing.md, marginRight: spacing.md },
  unitInfo: { flex: 1 },
});
