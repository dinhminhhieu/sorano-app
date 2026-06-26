import React from 'react';
import { Pressable } from 'react-native';
import { AppText } from './AppText';
import { useThemeColors } from '@/components/providers/AppConfigProvider';
import { colors } from '@/theme';

type Props = {
  label: string;
  onPress?: () => void;
  disabled?: boolean;
};

export const AppLink = ({ label, onPress, disabled }: Props) => {
  const color = useThemeColors();
  return (
    <Pressable onPress={onPress} disabled={disabled} hitSlop={8}>
      <AppText
        weight="semibold"
        color={disabled ? colors.textMuted : color.primary}
      >
        {label}
      </AppText>
    </Pressable>
  );
};
