import React from 'react';
import { Pressable, StyleSheet, View, ViewStyle } from 'react-native';
import { AppText } from './AppText';
import { useThemeColors } from '@/components/providers/AppConfigProvider';
import { colors, fontSize, fontWeight, radius, spacing } from '@/theme';

type Props = {
  message?: string;
  onRetry?: () => void;
  style?: ViewStyle;
};

/** Hiển thị khi request lỗi, cho phép retry. */
export const ErrorView = ({
  message = 'Đã có lỗi xảy ra. Vui lòng thử lại.',
  onRetry,
  style,
}: Props) => {
  const c = useThemeColors();
  return (
    <View style={[styles.container, style]}>
      <AppText variant="body" color={colors.textMuted} style={styles.message}>
        {message}
      </AppText>
      {onRetry ? (
        <Pressable
          onPress={onRetry}
          style={[styles.button, { borderColor: c.primary }]}
          hitSlop={8}
        >
          <AppText weight="semibold" color={c.primary}>
            Thử lại
          </AppText>
        </Pressable>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  message: { textAlign: 'center', marginBottom: spacing.lg },
  button: {
    borderWidth: 1,
    borderRadius: radius.md,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
  },
});
