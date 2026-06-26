import React from 'react';
import { Pressable, StyleSheet, View, ViewStyle, StyleProp } from 'react-native';
import { colors, radius, spacing } from '@/theme';

type Props = {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  /** True = theme sẽ dùng surface bg (cho item trong list). */
  variant?: 'default' | 'surface';
};

export const Card = ({ children, style, onPress, variant = 'default' }: Props) => {
  const Wrapper = onPress ? Pressable : View;
  return (
    <Wrapper
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        variant === 'surface' && styles.surface,
        pressed && onPress && styles.pressed,
        style,
      ]}
    >
      {children}
    </Wrapper>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
    padding: spacing.lg,
  },
  surface: {
    backgroundColor: colors.surface,
  },
  pressed: { opacity: 0.85 },
});
