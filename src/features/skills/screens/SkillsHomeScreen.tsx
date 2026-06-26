import React from 'react';
import {
  FlatList,
  ScrollView,
  SectionList,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  AppText,
  Badge,
  Card,
  EmptyState,
  ErrorView,
  SectionHeader,
  AppImage,
} from '@/components/ui';
import { useGetGrammarCategories } from '@/hooks/features/use-material.hook';
import { useGetLevels, useGetTopics } from '@/hooks/features/use-catalog-ref.hook';
import { colors, spacing } from '@/theme';

/** Tab Skills — luyện tập theo kỹ năng (vocab, grammar, reading, listening, speaking, writing). */
export const SkillsHomeScreen = () => {
  const { data: grammarCats } = useGetGrammarCategories();
  const { data: levels } = useGetLevels();
  const { data: topics } = useGetTopics();

  const skillSections = [
    {
      title: 'Từ vựng',
      subtitle: 'Học từ mới mỗi ngày',
      icon: '📖',
      action: () => {/* nav to VocabularyList */},
    },
    {
      title: 'Ngữ pháp',
      subtitle: `${grammarCats?.data?.length ?? 0} chủ đề`,
      icon: '📐',
      action: () => {/* nav to GrammarCategoryList */},
    },
    {
      title: 'Đọc hiểu',
      subtitle: 'Luyện đọc passages',
      icon: '📰',
      action: () => {/* nav to ReadingList */},
    },
    {
      title: 'Nghe',
      subtitle: 'Listening practice',
      icon: '🎧',
      action: () => {/* nav to ListeningList */},
    },
    {
      title: 'Nói',
      subtitle: 'Speaking prompts',
      icon: '🗣️',
      action: () => {/* nav to SpeakingList */},
    },
    {
      title: 'Viết',
      subtitle: 'Writing practice',
      icon: '✍️',
      action: () => {/* nav to WritingList */},
    },
  ];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.container}>
        <AppText variant="title">Kỹ năng</AppText>
        <AppText variant="caption" style={styles.subtitle}>
          Chọn kỹ năng muốn luyện tập
        </AppText>

        {skillSections.map((skill) => (
          <TouchableOpacity key={skill.title} onPress={skill.action}>
            <Card style={styles.skillCard}>
              <AppText style={styles.skillIcon}>{skill.icon}</AppText>
              <View style={styles.skillInfo}>
                <AppText variant="body" weight="semibold">{skill.title}</AppText>
                <AppText variant="caption" color={colors.textMuted}>{skill.subtitle}</AppText>
              </View>
              <AppText variant="caption" color={colors.textMuted}>›</AppText>
            </Card>
          </TouchableOpacity>
        ))}

        {/* Topics */}
        <SectionHeader title="Chủ đề" subtitle="Lọc học liệu theo chủ đề" />
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={topics?.data ?? []}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.topicList}
          renderItem={({ item }) => (
            <Card style={styles.topicCard}>
              <AppImage uri={item.imageUrl} style={styles.topicImg} />
              <AppText variant="caption" weight="medium" numberOfLines={1}>
                {item.name}
              </AppText>
            </Card>
          )}
        />

        {/* Levels */}
        <SectionHeader title="Trình độ" subtitle="CEFR levels" />
        <View style={styles.levelRow}>
          {(levels?.data ?? []).map((level) => (
            <Card key={level.id} style={styles.levelCard}>
              <AppText variant="subtitle" weight="bold" color={colors.primary}>
                {level.cefrLevel}
              </AppText>
              <AppText variant="caption">{level.name}</AppText>
            </Card>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, padding: spacing.lg },
  subtitle: { marginTop: spacing.xs, marginBottom: spacing.xl },
  skillCard: { marginBottom: spacing.md },
  skillRow: { flexDirection: 'row', alignItems: 'center' },
  skillIcon: { fontSize: 28, marginRight: spacing.lg },
  skillInfo: { flex: 1 },
  topicList: { paddingRight: spacing.lg, marginBottom: spacing.lg },
  topicCard: { width: 100, marginRight: spacing.md, alignItems: 'center' },
  topicImg: { width: 64, height: 64, borderRadius: spacing.md, marginBottom: spacing.xs },
  levelRow: { flexDirection: 'row', gap: spacing.md },
  levelCard: { flex: 1, alignItems: 'center', padding: spacing.md },
});
