import React from 'react';
import { Platform, StyleSheet, View } from 'react-native';
import { AppText, SocialButton } from '@/components/ui';
import { useSocialAuth } from '@/hooks/features/use-social-auth.hook';
import { colors, spacing } from '@/theme';

/**
 * Khối đăng nhập mạng xã hội dùng chung cho Login/Register.
 * Apple chỉ hiện trên iOS (App Store yêu cầu Sign in with Apple khi có social khác).
 */
export const SocialAuthSection = () => {
  const { signInWith } = useSocialAuth();

  return (
    <View style={styles.wrap}>
      <View style={styles.dividerRow}>
        <View style={styles.line} />
        <AppText variant="caption" color={colors.textMuted}>
          hoặc tiếp tục với
        </AppText>
        <View style={styles.line} />
      </View>

      <View style={styles.buttons}>
        <SocialButton provider="google" onPress={() => signInWith('google')} />
        <SocialButton
          provider="facebook"
          onPress={() => signInWith('facebook')}
        />
        {Platform.OS === 'ios' ? (
          <SocialButton provider="apple" onPress={() => signInWith('apple')} />
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: { marginTop: spacing.xl },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  line: { flex: 1, height: 1, backgroundColor: colors.border },
  buttons: { gap: spacing.md, marginTop: spacing.xl },
});
