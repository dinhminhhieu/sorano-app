import React from 'react';
import { StyleSheet, Text, TextProps } from 'react-native';
import { colors, fontSize, fontWeight } from '@/theme';

type Variant = 'title' | 'subtitle' | 'body' | 'caption';

type Props = TextProps & {
  variant?: Variant;
  color?: string;
  weight?: keyof typeof fontWeight;
};

export const AppText = ({
  variant = 'body',
  color,
  weight,
  style,
  ...rest
}: Props) => (
  <Text
    style={[
      styles[variant],
      color ? { color } : null,
      weight ? { fontWeight: fontWeight[weight] } : null,
      style,
    ]}
    {...rest}
  />
);

const styles = StyleSheet.create({
  title: { fontSize: fontSize.xl, fontWeight: fontWeight.bold, color: colors.text },
  subtitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.semibold,
    color: colors.text,
  },
  body: {
    fontSize: fontSize.md,
    fontWeight: fontWeight.regular,
    color: colors.text,
  },
  caption: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.regular,
    color: colors.textMuted,
  },
});
