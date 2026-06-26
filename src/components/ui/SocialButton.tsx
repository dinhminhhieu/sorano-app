import React from 'react';
import { Pressable, StyleSheet, View, ViewStyle } from 'react-native';
import { AppText } from './AppText';
import { SocialIcon, TSocialProvider } from '../vector/SocialIcon';
import { colors, radius, spacing } from '@/theme';

export type { TSocialProvider };

const META: Record<TSocialProvider, { label: string }> = {
  google: { label: 'Google' },
  facebook: { label: 'Facebook' },
  apple: { label: 'Apple' },
};

type Props = {
  provider: TSocialProvider;
  onPress?: () => void;
  disabled?: boolean;
  style?: ViewStyle;
};

export const SocialButton = ({ provider, onPress, disabled, style }: Props) => {
  const m = META[provider];
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.btn,
        pressed && styles.pressed,
        disabled && styles.disabled,
        style,
      ]}
    >
      <View style={styles.icon}>
        <SocialIcon provider={provider} size={20} />
      </View>
      <AppText weight="semibold" color={colors.text}>
        Tiếp tục với {m.label}
      </AppText>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    height: 52,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  icon: { width: 22, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.7 },
  disabled: { opacity: 0.5 },
});
