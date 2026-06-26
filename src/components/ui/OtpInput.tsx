import React, { useRef, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { AppText } from './AppText';
import { useThemeColors } from '@/components/providers/AppConfigProvider';
import { colors, radius, spacing } from '@/theme';

type Props = {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  autoFocus?: boolean;
};

/**
 * OTP gồm `length` ô. Một TextInput ẩn bắt input, các ô chỉ để hiển thị.
 * Phẳng, viền rõ — ô đang nhập viền primary. Không shadow.
 */
export const OtpInput = ({
  value,
  onChange,
  length = 6,
  autoFocus,
}: Props) => {
  const inputRef = useRef<TextInput>(null);
  const [focused, setFocused] = useState(false);
  const cells = Array.from({ length });
  const c = useThemeColors();

  return (
    <Pressable style={styles.row} onPress={() => inputRef.current?.focus()}>
      {cells.map((_, i) => {
        const char = value[i] ?? '';
        const isActive =
          focused &&
          (i === value.length ||
            (value.length === length && i === length - 1));
        return (
          <View
            key={i}
            style={[
              styles.cell,
              char ? styles.filled : null,
              isActive ? { borderColor: c.primary } : null,
            ]}
          >
            <AppText variant="subtitle">{char}</AppText>
          </View>
        );
      })}
      <TextInput
        ref={inputRef}
        value={value}
        onChangeText={(t) => onChange(t.replace(/\D/g, '').slice(0, length))}
        keyboardType="number-pad"
        maxLength={length}
        autoFocus={autoFocus}
        caretHidden
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={styles.hiddenInput}
      />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: spacing.sm },
  cell: {
    flex: 1,
    height: 56,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.inputBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filled: { borderColor: colors.borderStrong },
  hiddenInput: { position: 'absolute', width: 1, height: 1, opacity: 0 },
});
