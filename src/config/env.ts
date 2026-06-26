import { Platform } from 'react-native';

/**
 * Cấu hình môi trường. Bare RN không có process.env như Next.js → khai báo ở đây.
 * - Android emulator gọi máy host qua 10.0.2.2 (KHÔNG phải localhost).
 * - iOS simulator dùng localhost bình thường.
 * Khi chạy device thật / staging / prod: đổi sang IP LAN hoặc domain
 * (hoặc tích hợp react-native-config để đọc từ .env theo từng build).
 */
const DEV_API_URL = Platform.select({
  android: 'http://10.0.2.2:8000',
  ios: 'http://localhost:8000',
  default: 'http://localhost:8000',
}) as string;

// __DEV__ guard: release build KHÔNG được trỏ localhost. TODO: domain prod thật.
const PROD_API_URL = 'https://api.sorano.app';
export const API_URL = __DEV__ ? DEV_API_URL : PROD_API_URL;
export const API_VERSION = 'api/v1';

/** baseURL = http://host/api/v1 — mobile dùng route client (KHÔNG prefix admin/). */
export const BASE_URL = `${API_URL}/${API_VERSION}`;

// Định danh store cho màn force-update. TODO: thay bằng giá trị thật khi publish.
export const APP_STORE_ID = '000000000'; // iOS App Store id
export const ANDROID_PACKAGE = 'com.soranoapp'; // Android applicationId

/**
 * Version app gửi lên backend để check force-update.
 * TODO: thay bằng react-native-device-info `getVersion()` khi tích hợp,
 * để luôn khớp version build thật thay vì hardcode.
 */
export const APP_VERSION = '1.0.0';

export const HTTP_TIMEOUT = 30000;
export const REFRESH_TIMEOUT = 60000;
