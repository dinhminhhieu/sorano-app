import React, { useCallback, useEffect, useState } from 'react';
import { Alert, StyleSheet, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppButton, AppLink, AppText, OtpInput } from '@/components/ui';
import { ApiError } from '@/config/api/axios-client';
import { useResendOtp, useVerifyOtp } from '@/hooks/features/use-auth.hook';
import { colors, spacing } from '@/theme';
import type { AuthStackParamList } from '@/navigation/types';
import { AuthLayout } from '../components/AuthLayout';

const RESEND_COOLDOWN = 60;

type Props = NativeStackScreenProps<AuthStackParamList, 'VerifyOtp'>;

export const VerifyOtpScreen = ({ navigation, route }: Props) => {
  const { email } = route.params;
  const [otp, setOtp] = useState('');
  // Server vừa gửi OTP lúc register (khóa rate-limit 60s) → bắt đầu đếm ngược ngay.
  const [cooldown, setCooldown] = useState(RESEND_COOLDOWN);
  const verify = useVerifyOtp();
  const resend = useResendOtp();

  useEffect(() => {
    if (cooldown <= 0) {
      return;
    }
    const timer = setInterval(() => setCooldown((c) => c - 1), 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const submit = useCallback(
    (code: string) => {
      if (code.length !== 6 || verify.isPending) {
        return;
      }
      verify.mutate(
        { email, otp: code },
        {
          // verify-otp KHÔNG trả token → về Login (prefill email) để đăng nhập.
          onSuccess: () => navigation.navigate('Login', { email, verified: true }),
          onError: (e) => {
            setOtp('');
            Alert.alert(
              'Xác thực thất bại',
              e instanceof ApiError ? e.message : 'Mã OTP không đúng.',
            );
          },
        },
      );
    },
    [email, navigation, verify],
  );

  const onChangeOtp = (value: string) => {
    setOtp(value);
    if (value.length === 6) {
      submit(value);
    }
  };

  const onResend = () => {
    resend.mutate(
      { email },
      {
        onSuccess: () => {
          setOtp('');
          setCooldown(RESEND_COOLDOWN);
        },
        onError: (e) =>
          Alert.alert(
            'Không gửi lại được',
            e instanceof ApiError ? e.message : 'Thử lại sau.',
          ),
      },
    );
  };

  return (
    <AuthLayout
      title="Xác thực email"
      subtitle={`Nhập mã 6 số vừa gửi tới ${email}.`}
    >
      <OtpInput value={otp} onChange={onChangeOtp} autoFocus />

      <View style={styles.submit}>
        <AppButton
          title="Xác nhận"
          onPress={() => submit(otp)}
          loading={verify.isPending}
          disabled={otp.length !== 6}
        />
      </View>

      <View style={styles.resendRow}>
        {cooldown > 0 ? (
          <AppText color={colors.textMuted}>Gửi lại mã sau {cooldown}s</AppText>
        ) : (
          <>
            <AppText color={colors.textMuted}>Chưa nhận được mã? </AppText>
            <AppLink
              label="Gửi lại"
              onPress={onResend}
              disabled={resend.isPending}
            />
          </>
        )}
      </View>

      <View style={styles.editRow}>
        <AppLink label="Đổi email" onPress={() => navigation.goBack()} />
      </View>
    </AuthLayout>
  );
};

const styles = StyleSheet.create({
  submit: { marginTop: spacing.xl },
  resendRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  editRow: { alignItems: 'center', marginTop: spacing.md },
});
