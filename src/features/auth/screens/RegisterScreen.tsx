import React from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppButton, AppLink, AppText, AppTextInput } from '@/components/ui';
import { ApiError } from '@/config/api/axios-client';
import { useRegister } from '@/hooks/features/use-auth.hook';
import { colors, spacing } from '@/theme';
import type { AuthStackParamList } from '@/navigation/types';
import { AuthLayout } from '../components/AuthLayout';
import { SocialAuthSection } from '../components/SocialAuthSection';
import { registerSchema, type RegisterForm } from '../schemas/auth.schema';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export const RegisterScreen = ({ navigation }: Props) => {
  const register = useRegister();
  const { control, handleSubmit } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: { displayName: '', email: '', password: '' },
  });

  const onSubmit = (values: RegisterForm) => {
    register.mutate(values, {
      onSuccess: () =>
        navigation.navigate('VerifyOtp', { email: values.email }),
      onError: e =>
        Alert.alert(
          'Đăng ký thất bại',
          e instanceof ApiError ? e.message : 'Có lỗi xảy ra, thử lại sau.',
        ),
    });
  };

  return (
    <AuthLayout
      title="Tạo tài khoản"
      subtitle="Chỉ mất một phút để bắt đầu hành trình học tiếng Anh."
      footer={
        <>
          <AppText color={colors.textSecondary}>Đã có tài khoản? </AppText>
          <AppLink
            label="Đăng nhập"
            onPress={() => navigation.navigate('Login')}
          />
        </>
      }
    >
      <Controller
        control={control}
        name="displayName"
        render={({ field, fieldState }) => (
          <AppTextInput
            label="Tên hiển thị"
            placeholder="Nguyễn Văn A"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
          />
        )}
      />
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
            placeholder="Tối thiểu 8 ký tự"
            secureTextEntry
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            error={fieldState.error?.message}
          />
        )}
      />
      <AppText variant="caption" color={colors.textMuted} style={styles.hint}>
        Mật khẩu cần ít nhất 8 ký tự, gồm 1 chữ hoa và 1 chữ số.
      </AppText>

      <View style={styles.submit}>
        <AppButton
          title="Tạo tài khoản"
          onPress={handleSubmit(onSubmit)}
          loading={register.isPending}
        />
      </View>

      <SocialAuthSection />
    </AuthLayout>
  );
};

const styles = StyleSheet.create({
  hint: { marginTop: -spacing.sm, marginBottom: spacing.lg },
  submit: { marginTop: spacing.sm },
});
