import React from 'react';
import { Alert, Linking, Platform, StyleSheet, View } from 'react-native';
import { AppButton, AppText, Screen } from '@/components/ui';
import { ANDROID_PACKAGE, APP_STORE_ID } from '@/config/env';
import { spacing } from '@/theme';
import type { TAppVersionCheck } from '@/types/features/app-version.type';

// Dùng https (play.google.com / apps.apple.com): luôn mở được — resolve sang
// app store nếu có, không thì mở trình duyệt. Tránh scheme market:// (no-op khi
// thiếu Play app). Định danh store lấy từ env (TODO: thay giá trị thật).
const STORE_URL = Platform.select({
  ios: `https://apps.apple.com/app/id${APP_STORE_ID}`,
  android: `https://play.google.com/store/apps/details?id=${ANDROID_PACKAGE}`,
  default: '',
}) as string;

export const ForceUpdateScreen = ({ info }: { info?: TAppVersionCheck }) => {
  const openStore = async () => {
    if (!STORE_URL) {
      return;
    }
    try {
      await Linking.openURL(STORE_URL);
    } catch {
      Alert.alert(
        'Không mở được cửa hàng',
        `Vui lòng cập nhật thủ công tại:\n${STORE_URL}`,
      );
    }
  };

  const description = info?.releaseNotes?.trim()
    ? info.releaseNotes
    : `Vui lòng cập nhật lên phiên bản ${
        info?.latestVersion ?? 'mới nhất'
      } để tiếp tục sử dụng.`;

  return (
    <Screen>
      <View style={styles.container}>
        <AppText variant="title" style={styles.center}>
          Đã có phiên bản mới
        </AppText>
        <AppText variant="body" color={undefined} style={[styles.center, styles.desc]}>
          {description}
        </AppText>
        <AppButton title="Cập nhật ngay" onPress={openStore} style={styles.button} />
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  center: { textAlign: 'center' },
  desc: { marginTop: spacing.md },
  button: { marginTop: spacing.xl, alignSelf: 'stretch' },
});
