import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { Edge, SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing } from '@/theme';

type Props = {
  children: React.ReactNode;
  style?: ViewStyle;
  padded?: boolean;
  edges?: readonly Edge[];
};

export const Screen = ({
  children,
  style,
  padded = true,
  edges = ['top', 'bottom'],
}: Props) => (
  <SafeAreaView style={styles.safe} edges={edges}>
    <View style={[styles.container, padded && styles.padded, style]}>
      {children}
    </View>
  </SafeAreaView>
);

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1 },
  padded: { padding: spacing.lg },
});
