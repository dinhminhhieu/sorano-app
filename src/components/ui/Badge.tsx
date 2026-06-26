import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { AppText } from './AppText';
import { colors, fontSize, radius, spacing } from '@/theme';

type BadgeVariant = 'primary' | 'success' | 'danger' | 'muted';

type Props = {
  label: string;
  variant?: BadgeVariant;
  style?: ViewStyle;
};

const variantColors: Record<BadgeVariant, { bg: string; text: string }> = {
  primary: { bg: '#EFF6FF', text: colors.primary },
  success: { bg: colors.successSoft, text: colors.success },
  danger: { bg: colors.dangerSoft, text: colors.danger },
  muted: { bg: colors.surface, text: colors.textMuted },
};

export const Badge = ({ label, variant = 'muted', style }: Props) => {
  const c = variantColors[variant];
  return (
    <View style={[styles.badge, { backgroundColor: c.bg }, style]}>
      <AppText
        variant="caption"
        weight="medium"
        color={c.text}
      >
        {label}
      </AppText>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
});
