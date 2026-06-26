import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { AppText } from './AppText';
import { useThemeColors } from '@/components/providers/AppConfigProvider';
import { colors, spacing } from '@/theme';

export const LoadingView = ({ message }: { message?: string }) => {
  const c = useThemeColors();
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={c.primary} />
      {message ? (
        <AppText variant="caption" style={styles.message}>
          {message}
        </AppText>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  message: { marginTop: spacing.md },
});
