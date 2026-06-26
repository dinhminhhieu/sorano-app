import React from 'react';
import { Image, StyleSheet, View, ViewStyle } from 'react-native';
import { AppText } from './AppText';
import {
  useAppConfig,
  useThemeColors,
} from '@/components/providers/AppConfigProvider';
import { fontSize, radius, spacing } from '@/theme';

type Props = {
  style?: ViewStyle;
};

export const BrandMark = ({ style }: Props) => {
  const { appName, logoUrl } = useAppConfig();
  const c = useThemeColors();
  const initials = appName.trim().slice(0, 2).toUpperCase() || 'SO';

  return (
    <View style={[styles.row, style]}>
      <View style={styles.badge}>
        {logoUrl ? (
          <Image
            source={{ uri: logoUrl }}
            style={styles.logo}
            resizeMode="contain"
          />
        ) : (
          <AppText weight="bold" color={c.primary} style={styles.badgeText}>
            {initials}
          </AppText>
        )}
      </View>
      <AppText weight="bold" color={c.primary} style={styles.word}>
        {appName}
      </AppText>
    </View>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center' },
  badge: {
    width: 65,
    height: 65,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
    overflow: 'hidden',
  },
  logo: { width: '100%', height: '100%' },
  badgeText: { fontSize: fontSize.sm },
  word: { fontSize: fontSize.xl },
});
