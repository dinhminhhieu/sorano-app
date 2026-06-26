import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { AppText } from './AppText';
import { colors, spacing } from '@/theme';

type Props = {
  title?: string;
  description?: string;
  style?: ViewStyle;
};

export const EmptyState = ({
  title = 'Trống',
  description,
  style,
}: Props) => (
  <View style={[styles.container, style]}>
    <AppText variant="subtitle" weight="semibold" color={colors.textMuted}>
      {title}
    </AppText>
    {description ? (
      <AppText variant="caption" color={colors.placeholder} style={styles.desc}>
        {description}
      </AppText>
    ) : null}
  </View>
);

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.xxl,
  },
  desc: { marginTop: spacing.xs, textAlign: 'center' },
});
