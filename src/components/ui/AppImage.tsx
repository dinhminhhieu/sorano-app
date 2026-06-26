import React from 'react';
import { Image, ImageStyle, StyleSheet, View, ViewStyle } from 'react-native';
import { colors, radius, spacing } from '@/theme';

type Props = {
  uri: string | null | undefined;
  aspectRatio?: number;
  style?: ImageStyle;
};

/** Responsive image banner / cover với rounded corners + fallback. */
export const AppImage = ({ uri, aspectRatio = 16 / 9, style }: Props) => {
  if (!uri) {
    return <View style={[styles.placeholder, { aspectRatio }, style]} />;
  }
  return (
    <Image
      source={{ uri }}
      style={[styles.image, { aspectRatio }, style]}
      resizeMode="cover"
    />
  );
};

const styles = StyleSheet.create({
  image: {
    width: '100%',
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  } as ImageStyle,
  placeholder: {
    width: '100%',
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  } as ViewStyle,
});
