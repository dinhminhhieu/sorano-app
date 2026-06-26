import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { AppText } from './AppText';
import { colors, spacing } from '@/theme';

type Props = {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  style?: ViewStyle;
};

export const SectionHeader = ({ title, subtitle, action, style }: Props) => (
  <View style={[styles.wrap, style]}>
    <View style={styles.textWrap}>
      <AppText variant="subtitle">{title}</AppText>
      {subtitle ? (
        <AppText variant="caption" style={styles.subtitle}>
          {subtitle}
        </AppText>
      ) : null}
    </View>
    {action ? <View>{action}</View> : null}
  </View>
);

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  textWrap: { flex: 1, marginRight: spacing.sm },
  subtitle: { marginTop: 2 },
});
