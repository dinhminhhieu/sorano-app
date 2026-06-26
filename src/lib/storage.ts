import * as Keychain from 'react-native-keychain';

// Lưu token an toàn: iOS → Keychain, Android → Keystore/EncryptedSharedPreferences.
// Mỗi token một "service" riêng để map 1-1 với interface tokenStorage.
const ACCOUNT = 'sorano';
const ACCESS_SERVICE = 'com.soranoapp.token.access';
const REFRESH_SERVICE = 'com.soranoapp.token.refresh';

// AFTER_FIRST_UNLOCK: đọc được sau lần mở khoá máy đầu tiên (kể cả app chạy nền,
// cold start) — phù hợp cho access/refresh token.
const ACCESSIBLE = Keychain.ACCESSIBLE.AFTER_FIRST_UNLOCK;

async function read(service: string): Promise<string | null> {
  const creds = await Keychain.getGenericPassword({ service });
  return creds ? creds.password : null;
}

/**
 * Đọc/ghi token qua secure storage (Keychain/Keystore). Async như cũ nên
 * axios-client & auth.store KHÔNG đổi.
 */
export const tokenStorage = {
  getAccessToken(): Promise<string | null> {
    return read(ACCESS_SERVICE);
  },
  getRefreshToken(): Promise<string | null> {
    return read(REFRESH_SERVICE);
  },
  async setTokens(accessToken: string, refreshToken?: string): Promise<void> {
    await Keychain.setGenericPassword(ACCOUNT, accessToken, {
      service: ACCESS_SERVICE,
      accessible: ACCESSIBLE,
    });
    if (refreshToken) {
      await Keychain.setGenericPassword(ACCOUNT, refreshToken, {
        service: REFRESH_SERVICE,
        accessible: ACCESSIBLE,
      });
    }
  },
  async clear(): Promise<void> {
    await Promise.all([
      Keychain.resetGenericPassword({ service: ACCESS_SERVICE }),
      Keychain.resetGenericPassword({ service: REFRESH_SERVICE }),
    ]);
  },
};
