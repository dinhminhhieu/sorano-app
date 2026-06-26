export type TDevicePlatform = 'IOS' | 'ANDROID' | 'WEB';

export type TCheckAppVersionParams = {
  platform: TDevicePlatform;
  currentVersion?: string;
};

/** Khớp `AppVersionCheckDto` của backend (GET /app-versions/check). */
export type TAppVersionCheck = {
  platform: TDevicePlatform;
  currentVersion: string | null;
  latestVersion: string | null;
  latestBuildNumber: number | null;
  minVersion: string | null;
  releaseNotes: string | null;
  hasUpdate: boolean;
  mustUpdate: boolean;
};
