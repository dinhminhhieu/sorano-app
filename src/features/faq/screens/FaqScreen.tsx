import React, { useMemo, useState } from 'react';
import {
  FlatList,
  LayoutAnimation,
  Platform,
  StyleSheet,
  TouchableOpacity,
  UIManager,
  View,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import {
  AppText,
  AppTextInput,
  Card,
  EmptyState,
  ErrorView,
  LoadingView,
  Screen,
} from '@/components/ui';
import { useThemeColors } from '@/components/providers/AppConfigProvider';
import {
  useGetFaqs,
  useTrackFaqView,
} from '@/hooks/features/use-content-static.hook';
import { colors, radius, spacing } from '@/theme';
import type { TFaq } from '@/types/features/content-static.type';

// Enable LayoutAnimation for Android
if (
  Platform.OS === 'android' &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export const FaqScreen = () => {
  const c = useThemeColors();
  const navigation = useNavigation();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Fetch FAQ data
  const { data, isLoading, isError, error, refetch } = useGetFaqs();
  const trackView = useTrackFaqView();

  const faqList = data?.data ?? [];

  // Extract unique categories dynamically
  const categories = useMemo(() => {
    const list = faqList
      .map((item) => item.category)
      .filter((cat): cat is string => Boolean(cat));
    return ['Tất cả', ...Array.from(new Set(list))];
  }, [faqList]);

  // Filter FAQs based on category and search query
  const filteredFaqs = useMemo(() => {
    return faqList.filter((item) => {
      const matchesCategory =
        selectedCategory === 'Tất cả' || item.category === selectedCategory;
      const matchesSearch =
        !search.trim() ||
        item.question.toLowerCase().includes(search.toLowerCase()) ||
        item.answer.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [faqList, selectedCategory, search]);

  const handleToggleExpand = (id: string) => {
    // Enable smooth ease-in-ease-out animation
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
      trackView.mutate(id);
    }
  };

  if (isLoading) {
    return <LoadingView message="Đang tải danh sách câu hỏi trợ giúp..." />;
  }

  if (isError) {
    return (
      <Screen padded={false}>
        <ErrorView
          message={error?.message || 'Không thể tải câu hỏi trợ giúp.'}
          onRetry={refetch}
        />
      </Screen>
    );
  }

  return (
    <Screen padded={false}>
      {/* Header and Search */}
      <View style={styles.headerContainer}>
        <AppText variant="title" style={styles.headerTitle}>
          Trợ giúp & FAQ
        </AppText>
        <AppTextInput
          placeholder="Tìm kiếm câu hỏi hoặc câu trả lời..."
          value={search}
          onChangeText={setSearch}
          style={styles.searchInput}
        />
      </View>

      {/* Categories Horizontal Scroll */}
      {categories.length > 1 && (
        <View style={styles.categoriesContainer}>
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={categories}
            keyExtractor={(item) => item}
            contentContainerStyle={styles.categoriesList}
            renderItem={({ item }) => {
              const isActive = item === selectedCategory;
              return (
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => {
                    LayoutAnimation.configureNext(
                      LayoutAnimation.Presets.easeInEaseOut,
                    );
                    setSelectedCategory(item);
                  }}
                  style={[
                    styles.categoryPill,
                    isActive
                      ? { backgroundColor: c.primary, borderColor: c.primary }
                      : styles.categoryPillInactive,
                  ]}
                >
                  <AppText
                    variant="caption"
                    weight="medium"
                    color={isActive ? colors.white : colors.textSecondary}
                  >
                    {item}
                  </AppText>
                </TouchableOpacity>
              );
            }}
          />
        </View>
      )}

      {/* FAQ List */}
      <FlatList
        data={filteredFaqs}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            title="Không tìm thấy câu hỏi"
            description="Hãy thử nhập từ khóa khác hoặc chuyển sang chủ đề khác."
          />
        }
        renderItem={({ item }) => {
          const isExpanded = item.id === expandedId;
          return (
            <Card
              style={[
                styles.faqCard,
                isExpanded && { borderColor: c.primary },
              ]}
              onPress={() => handleToggleExpand(item.id)}
            >
              <View style={styles.faqHeader}>
                <View style={styles.faqQuestionContainer}>
                  {item.category ? (
                    <View
                      style={[
                        styles.categoryBadge,
                        { backgroundColor: c.primarySoft },
                      ]}
                    >
                      <AppText
                        variant="caption"
                        style={[styles.categoryBadgeText, { color: c.primary }]}
                      >
                        {item.category}
                      </AppText>
                    </View>
                  ) : null}
                  <AppText
                    variant="body"
                    weight="semibold"
                    style={styles.questionText}
                  >
                    {item.question}
                  </AppText>
                </View>
                <AppText
                  style={[
                    styles.chevron,
                    isExpanded && styles.chevronExpanded,
                    { color: isExpanded ? c.primary : colors.textSecondary },
                  ]}
                >
                  {isExpanded ? '▲' : '▼'}
                </AppText>
              </View>

              {isExpanded && (
                <View style={styles.answerContainer}>
                  <View style={styles.divider} />
                  <AppText variant="body" style={styles.answerText}>
                    {item.answer}
                  </AppText>
                  <View style={styles.footerRow}>
                    <AppText variant="caption" color={colors.textMuted}>
                      Lượt xem: {item.viewCount}
                    </AppText>
                  </View>
                </View>
              )}
            </Card>
          );
        }}
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    backgroundColor: colors.background,
  },
  headerTitle: {
    marginBottom: spacing.md,
  },
  searchInput: {
    marginBottom: 0,
  },
  categoriesContainer: {
    marginVertical: spacing.md,
  },
  categoriesList: {
    paddingHorizontal: spacing.lg,
    gap: spacing.sm,
  },
  categoryPill: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryPillInactive: {
    backgroundColor: colors.inputBg,
    borderColor: colors.border,
  },
  listContainer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xxl,
    gap: spacing.md,
  },
  faqCard: {
    backgroundColor: colors.white,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  faqQuestionContainer: {
    flex: 1,
    marginRight: spacing.md,
    gap: spacing.xs,
  },
  categoryBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: radius.md,
  },
  categoryBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  questionText: {
    fontSize: 16,
    color: colors.text,
    lineHeight: 22,
  },
  chevron: {
    fontSize: 12,
  },
  chevronExpanded: {
    transform: [{ scaleY: 1 }],
  },
  answerContainer: {
    marginTop: spacing.md,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginBottom: spacing.md,
  },
  answerText: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
  },
  footerRow: {
    marginTop: spacing.md,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
});
