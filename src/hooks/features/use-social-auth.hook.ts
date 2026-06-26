import { Alert } from 'react-native';
import type { TSocialProvider } from '@/components/ui';

const LABEL: Record<TSocialProvider, string> = {
  google: 'Google',
  facebook: 'Facebook',
  apple: 'Apple',
};

/**
 * SCAFFOLD đăng nhập mạng xã hội — CHƯA tích hợp thật (chỉ hiện thông báo).
 *
 * TODO khi làm thật:
 *  1. Cài SDK native + pod install + cấu hình native (URL scheme, Info.plist,
 *     GoogleService-Info.plist, FB appId, Apple capability):
 *     - @react-native-google-signin/google-signin
 *     - react-native-fbsdk-next
 *     - @invertase/react-native-apple-authentication (iOS only)
 *  2. Lấy idToken/accessToken từ SDK theo provider.
 *  3. Gọi backend: POST `auth/<provider>` { token } → { accessToken, refreshToken }
 *     (endpoint chưa có ở sorano-be — cần dựng + sửa User model: provider, password nullable).
 *  4. authStore.signIn(tokens) như luồng login thường → RootNavigator tự sang Main.
 */
export const useSocialAuth = () => {
  const signInWith = (provider: TSocialProvider) => {
    // TODO: thay Alert bằng luồng SDK + gọi BE (xem ghi chú phía trên).
    Alert.alert(
      'Sắp ra mắt',
      `Đăng nhập bằng ${LABEL[provider]} đang được hoàn thiện.`,
    );
  };

  return { signInWith };
};
