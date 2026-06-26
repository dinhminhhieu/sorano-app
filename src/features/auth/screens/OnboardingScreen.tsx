import React, { useRef, useState } from 'react';
import {
  FlatList,
  Image,
  StyleSheet,
  useWindowDimensions,
  View,
  type ViewToken,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppButton, AppLink, AppText, BrandMark } from '@/components/ui';
import {
  useAppConfig,
  useThemeColors,
} from '@/components/providers/AppConfigProvider';
import { useGetOnboarding } from '@/hooks/features/use-onboarding.hook';
import { colors, radius, spacing } from '@/theme';
import type { TOnboardingSlide } from '@/types/features/onboarding.type';
import type { AuthStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<AuthStackParamList, 'Onboarding'>;

const Slide = ({
  slide,
  width,
  imageHeight,
}: {
  slide: TOnboardingSlide;
  width: number;
  imageHeight: number;
}) => {
  const color = useThemeColors();
  const { appName } = useAppConfig();
  return (
    <View style={[styles.slide, { width }]}>
      <View
        style={[
          styles.imageWrap,
          { height: imageHeight, backgroundColor: color.primarySoft },
        ]}
      >
        {slide.imageUrl ? (
          <Image
            source={{ uri: slide.imageUrl }}
            style={styles.image}
            resizeMode="cover"
          />
        ) : (
          <AppText variant="title" color={color.primary}>
            {appName}
          </AppText>
        )}
      </View>

      <AppText weight="bold" style={styles.title}>
        {slide.title}
      </AppText>
      {slide.description ? (
        <AppText
          variant="body"
          color={colors.textSecondary}
          style={styles.description}
        >
          {slide.description}
        </AppText>
      ) : null}
    </View>
  );
};

export const OnboardingScreen = ({ navigation }: Props) => {
  const { width, height } = useWindowDimensions();
  const imageHeight = Math.round(height * 0.34);
  const c = useThemeColors();

  const { data } = useGetOnboarding();
  const apiSlides = data?.data ?? [];
  const slides = apiSlides.length ? apiSlides : [];

  const listRef = useRef<FlatList<TOnboardingSlide>>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const isLast = activeIndex >= slides.length - 1;

  const viewabilityConfig = useRef({ viewAreaCoveragePercentThreshold: 50 });
  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      const first = viewableItems[0];
      if (first?.index != null) setActiveIndex(first.index);
    },
  );

  const handlePrimary = () => {
    if (isLast) {
      navigation.navigate('Register');
    } else {
      listRef.current?.scrollToIndex({
        index: activeIndex + 1,
        animated: true,
      });
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <BrandMark />
        <AppLink label="Bỏ qua" onPress={() => navigation.navigate('Login')} />
      </View>

      <FlatList
        ref={listRef}
        data={slides}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <Slide slide={item} width={width} imageHeight={imageHeight} />
        )}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        viewabilityConfig={viewabilityConfig.current}
        onViewableItemsChanged={onViewableItemsChanged.current}
        getItemLayout={(_, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
        style={styles.list}
      />

      <View style={styles.dots}>
        {slides.map((slide, index) => (
          <View
            key={slide.id}
            style={[
              styles.dot,
              index === activeIndex && styles.dotActive,
              index === activeIndex && { backgroundColor: c.primary },
            ]}
          />
        ))}
      </View>

      <View style={styles.actions}>
        <AppButton
          title={isLast ? 'Bắt đầu ngay' : 'Tiếp tục'}
          onPress={handlePrimary}
        />
        <View style={styles.loginRow}>
          <AppText color={colors.textSecondary}>Đã có tài khoản? </AppText>
          <AppLink
            label="Đăng nhập"
            onPress={() => navigation.navigate('Login')}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
  },
  list: { flex: 1 },
  slide: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    alignItems: 'center',
  },
  imageWrap: {
    width: '100%',
    borderRadius: radius.lg,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginBottom: spacing.xxl,
  },
  image: { width: '100%', height: '100%' },
  title: { fontSize: 26, textAlign: 'center', color: colors.text },
  description: {
    marginTop: spacing.md,
    textAlign: 'center',
    lineHeight: 24,
    maxWidth: 340,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.lg,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: radius.full,
    backgroundColor: colors.border,
    marginHorizontal: 4,
  },
  dotActive: { width: 22 },
  actions: { paddingHorizontal: spacing.xl, paddingBottom: spacing.lg },
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.lg,
  },
});
