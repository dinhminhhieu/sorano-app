import React, { forwardRef, useState } from 'react';
import {
  Pressable,
  StyleSheet,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';
import { AppText } from './AppText';
import { useThemeColors } from '@/components/providers/AppConfigProvider';
import { colors, fontSize, radius, spacing } from '@/theme';

type Props = TextInputProps & {
  label?: string;
  error?: string;
  secureTextEntry?: boolean;
};

export const AppTextInput = forwardRef<TextInput, Props>(
  (
    { label, error, secureTextEntry, style, onFocus, onBlur, ...rest },
    ref,
  ) => {
    const [focused, setFocused] = useState(false);
    const [hidden, setHidden] = useState(Boolean(secureTextEntry));
    const c = useThemeColors();

    return (
      <View style={styles.wrap}>
        {label ? (
          <AppText
            variant="caption"
            weight="medium"
            color={colors.textSecondary}
            style={styles.label}
          >
            {label}
          </AppText>
        ) : null}

        <View
          style={[
            styles.field,
            focused && styles.focused,
            focused && { borderColor: c.primary },
            Boolean(error) && styles.errored,
          ]}
        >
          <TextInput
            ref={ref}
            style={[styles.input, style]}
            placeholderTextColor={colors.placeholder}
            secureTextEntry={hidden}
            onFocus={(e) => {
              setFocused(true);
              onFocus?.(e);
            }}
            onBlur={(e) => {
              setFocused(false);
              onBlur?.(e);
            }}
            {...rest}
          />
          {secureTextEntry ? (
            <Pressable onPress={() => setHidden((h) => !h)} hitSlop={8}>
              <AppText variant="caption" weight="semibold" color={c.primary}>
                {hidden ? 'Hiện' : 'Ẩn'}
              </AppText>
            </Pressable>
          ) : null}
        </View>

        {error ? (
          <AppText variant="caption" color={colors.danger} style={styles.error}>
            {error}
          </AppText>
        ) : null}
      </View>
    );
  },
);

AppTextInput.displayName = 'AppTextInput';

const styles = StyleSheet.create({
  wrap: { marginBottom: spacing.lg },
  label: { marginBottom: spacing.xs },
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 54,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.inputBg,
    paddingHorizontal: spacing.lg,
  },
  focused: { borderWidth: 1.5 },
  errored: { borderColor: colors.danger },
  input: {
    flex: 1,
    fontSize: fontSize.md,
    color: colors.text,
    paddingVertical: 0,
  },
  error: { marginTop: spacing.xs },
});
