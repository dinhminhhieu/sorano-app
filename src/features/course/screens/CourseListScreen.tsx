import React, { useState } from 'react';
import { FlatList, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  AppButton,
  AppImage,
  AppText,
  Badge,
  Card,
  EmptyState,
  ErrorView,
  LoadingView,
  SectionHeader,
} from '@/components/ui';
import { useGetCourses } from '@/hooks/features/use-course.hook';
import { useGetLevels, useGetSkills } from '@/hooks/features/use-catalog-ref.hook';
import { colors, fontSize, radius, spacing } from '@/theme';
import type { TCourse } from '@/types/features';

/** Tab Courses — danh sách khóa học, filter theo skill/level/search. */
export const CourseListScreen = () => {
  const [search, setSearch] = useState('');
  const [skillId, setSkillId] = useState<string | undefined>();
  const [levelId, setLevelId] = useState<string | undefined>();
  const [page, setPage] = useState(1);

  const { data, isLoading, isError, refetch, isRefetching } = useGetCourses({
    search: search || undefined,
    skillId,
    levelId,
    page,
    limit: 20,
  });

  const items = data?.data.items ?? [];
  const meta = data?.data.meta;
  const isEmpty = items.length === 0 && !isLoading;

  const { data: skillsData } = useGetSkills();
  const skills = skillsData?.data ?? [];
  const { data: levelsData } = useGetLevels();
  const levels = levelsData?.data ?? [];

  const handleSelectSkill = (id?: string) => {
    setSkillId(id);
    setPage(1);
  };

  const handleSelectLevel = (id?: string) => {
    setLevelId(id);
    setPage(1);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        {/* Search bar */}
        <View style={styles.searchWrap}>
          <TextInput
            style={styles.searchInput}
            placeholder="Tìm khóa học..."
            placeholderTextColor={colors.placeholder}
            value={search}
            onChangeText={setSearch}
            autoCapitalize="none"
            returnKeyType="search"
            onSubmitEditing={() => setPage(1)}
          />
        </View>

        {/* Skill filter chips */}
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={skills}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.chipList}
          renderItem={({ item }) => {
            const active = skillId === item.id;
            return (
              <AppButton
                title={item.name}
                variant={active ? 'primary' : 'outline'}
                onPress={() =>
                  handleSelectSkill(active ? undefined : item.id)
                }
                style={styles.chip}
              />
            );
          }}
        />

        {/* Level filter chips */}
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={levels}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.chipList}
          renderItem={({ item }) => {
            const active = levelId === item.id;
            return (
              <AppButton
                title={item.name}
                variant={active ? 'primary' : 'outline'}
                onPress={() =>
                  handleSelectLevel(active ? undefined : item.id)
                }
                style={styles.chip}
              />
            );
          }}
        />

        {/* Results */}
        {isError ? (
          <ErrorView onRetry={refetch} />
        ) : isEmpty ? (
          <EmptyState
            title="Không tìm thấy khóa học"
            description="Thử tìm kiếm hoặc bộ lọc khác"
          />
        ) : (
          <FlatList
            data={items}
            keyExtractor={(item) => item.id}
            refreshing={isRefetching}
            onRefresh={refetch}
            contentContainerStyle={styles.list}
            renderItem={({ item: course }) => (
              <CourseCard course={course} />
            )}
            onEndReached={() => {
              if (meta?.hasNextPage) setPage((p) => p + 1);
            }}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

const CourseCard = ({ course }: { course: TCourse }) => (
  <Card style={styles.card}>
    <View style={styles.cardRow}>
      <AppImage uri={course.thumbnailUrl} style={styles.cardThumb} />
      <View style={styles.cardBody}>
        <AppText variant="body" weight="semibold" numberOfLines={2}>
          {course.title}
        </AppText>
        {course.subtitle ? (
          <AppText variant="caption" numberOfLines={1}>
            {course.subtitle}
          </AppText>
        ) : null}
        <View style={styles.cardMeta}>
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
      </View>
    </View>
  </Card>
);

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, padding: spacing.lg },
  searchWrap: { marginBottom: spacing.md },
  searchInput: {
    height: 48,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.inputBg,
    paddingHorizontal: spacing.lg,
    fontSize: fontSize.md,
    color: colors.text,
  },
  chipList: {
    paddingHorizontal: spacing.xs,
    marginBottom: spacing.sm,
    gap: spacing.xs,
  },
  chip: { height: 36, paddingHorizontal: spacing.md, borderRadius: radius.md },
  list: { paddingTop: spacing.sm, paddingBottom: spacing.xxl },
  card: { marginBottom: spacing.md },
  cardRow: { flexDirection: 'row' },
  cardThumb: { width: 80, height: 80, borderRadius: radius.md, marginRight: spacing.md },
  cardBody: { flex: 1, justifyContent: 'center' },
  cardMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
});
