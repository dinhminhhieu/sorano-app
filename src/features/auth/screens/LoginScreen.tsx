import React from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppButton, AppLink, AppText, AppTextInput } from '@/components/ui';
import { useAppConfig } from '@/components/providers/AppConfigProvider';
import { ApiError } from '@/config/api/axios-client';
import { useLogin } from '@/hooks/features/use-auth.hook';
import { colors, radius, spacing } from '@/theme';
import type { AuthStackParamList } from '@/navigation/types';
import { AuthLayout } from '../components/AuthLayout';
import { SocialAuthSection } from '../components/SocialAuthSection';
import { loginSchema, type LoginForm } from '../schemas/auth.schema';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export const LoginScreen = ({ navigation, route }: Props) => {
  const prefillEmail = route.params?.email ?? '';
  const justVerified = route.params?.verified ?? false;
  const { appName } = useAppConfig();
  const login = useLogin();
  const { control, handleSubmit } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: prefillEmail, password: '' },
  });

  const onSubmit = (values: LoginForm) => {
    login.mutate(values, {
      onError: e =>
        Alert.alert(
          'Đăng nhập thất bại',
          e instanceof ApiError ? e.message : 'Có lỗi xảy ra, thử lại sau.',
        ),
    });
  };

  return (
    <AuthLayout
      title="Chào mừng trở lại"
      subtitle={`Đăng nhập để tiếp tục học cùng ${appName}.`}
      footer={
        <>
          <AppText color={colors.textSecondary}>Chưa có tài khoản? </AppText>
          <AppLink
            label="Đăng ký"
            onPress={() => navigation.navigate('Register')}
          />
        </>
      }
    >
      {justVerified ? (
        <View style={styles.banner}>
          <AppText variant="caption" weight="medium" color={colors.success}>
            Xác thực email thành công — đăng nhập để bắt đầu.
          </AppText>
        </View>
      ) : null}

      <Controller
        control={control}
        name="email"
        render={({ field, fieldState }) => (
          <AppTextInput
            label="Email"
            placeholder="ban@email.com"
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="email-address"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
          />
        )}
      />
      <Controller
        control={control}
        name="password"
        render={({ field, fieldState }) => (
          <AppTextInput
            label="Mật khẩu"
            placeholder="Nhập mật khẩu"
            secureTextEntry
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
          />
        )}
      />

      <View style={styles.submit}>
        <AppButton
          title="Đăng nhập"
          onPress={handleSubmit(onSubmit)}
          loading={login.isPending}
        />
      </View>

      <SocialAuthSection />
    </AuthLayout>
  );
};

const styles = StyleSheet.create({
  banner: {
    backgroundColor: colors.successSoft,
    borderRadius: radius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    marginBottom: spacing.lg,
  },
  submit: { marginTop: spacing.sm },
});
