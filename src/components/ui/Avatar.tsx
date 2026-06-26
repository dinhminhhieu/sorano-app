import React from 'react';
import { Image, ImageStyle, StyleSheet, View, ViewStyle } from 'react-native';
import { colors } from '@/theme';

type Props = {
  uri: string | null | undefined;
  size?: number;
  style?: ImageStyle;
};

/** Hình tròn hiển thị avatar / thumbnail. Fallback placeholder nếu không có URI. */
export const Avatar = ({ uri, size = 48, style }: Props) => {
  if (uri) {
    return (
      <Image
        source={{ uri }}
        style={[
          styles.image,
          { width: size, height: size, borderRadius: size / 2 },
          style,
        ]}
      />
    );
  }
  return (
    <View
      style={[
        styles.placeholder,
        { width: size, height: size, borderRadius: size / 2 },
        style,
      ]}
    />
  );
};

const styles = StyleSheet.create({
  image: { backgroundColor: colors.surface } as ImageStyle,
  placeholder: { backgroundColor: colors.primarySoft } as ViewStyle,
});
