# CLAUDE.md — Sorano Mobile App (React Native)

Hướng dẫn kiến trúc + quy trình thêm **một module mới** cho app. Đọc kỹ trước khi code feature mới. Mục tiêu: mọi module theo cùng một khuôn để dễ đọc, dễ mở rộng.

---

## 1. Tech stack & quy ước chung

- **React Native CLI** (bare, không Expo) · TypeScript · RN 0.86 / React 19.
- **Data layer:** `axios` (1 instance + interceptors) + `@tanstack/react-query` (cache/server-state).
- **Client state:** `zustand` (vd `auth.store`).
- **Navigation:** `@react-navigation/native` + `native-stack`.
- **Storage:** `@react-native-async-storage/async-storage` (token), trừu tượng qua `src/lib/storage.ts`.
- **Path alias:** `@/*` → `src/*` (khai ở `tsconfig.json` + `babel.config.js`). Luôn import bằng `@/...`.

### Hợp đồng API (backend Sorano)
- Base URL: `http://host/api/v1` (xem `src/config/env.ts`). Mobile dùng **route client**, KHÔNG có prefix `admin/`.
- **Envelope success:** `{ success, statusCode, message?, data, timestamp }`. Interceptor **reject** khi lỗi (ném `ApiError`), nên `api.*` luôn resolve về `ApiSuccessResponse<T>` → đọc `res.data`.
- **List phân trang:** `data = { items, meta }`, `meta = { pageIndex, pageLimit, totalResults, totalPage, hasNextPage, hasPreviousPage }`.
- **Auth:** header `Authorization: Bearer <accessToken>`; 401 → interceptor tự refresh (`auth/refresh`), refresh fail → `authStore.signOut()`.
- **Public (không cần token):** `auth/*`, `app-versions/check`, `banners`, `faqs`. Còn lại cần đăng nhập.

---

## 2. Cấu trúc thư mục

```text
src/
├── config/
│   ├── env.ts                 # API_URL/BASE_URL/APP_VERSION (per-platform)
│   └── api/
│       ├── axios-client.ts    # axios instance + interceptors + refresh + `api` wrapper + ApiError
│       ├── end-point.ts       # <FEATURE>_ENDPOINT = { base, ... }
│       └── index.ts           # barrel
├── constants/
│   ├── common/index.ts        # EMPTY...
│   └── keys/query-key.ts      # <FEATURE>_QUERY_KEYS
├── types/
│   ├── base/                  # response (envelope), meta (pagination), params
│   └── features/              # <feature>.type.ts + index barrel
├── services/                  # <feature>.service.ts (gọi api)
├── hooks/features/            # use-<feature>.hook.ts (react-query)
├── store/                     # zustand stores (auth.store...)
├── lib/                       # storage.ts, query-client.ts
├── theme/                     # colors, spacing, typography (design tokens)
├── components/
│   ├── ui/                    # custom shared UI (AppText, AppButton, Screen, LoadingView)
│   └── providers/             # AppProviders (QueryClient + SafeArea)
├── features/<feature>/        # UI + logic riêng của feature (components/, VersionGate...)
└── navigation/                # RootNavigator + screens/
```

---

## 3. Quy trình thêm MỘT MODULE MỚI (vd `course`)

Làm tuần tự. Mẫu tham chiếu: **`app-version`** (service + hook + types + feature gate).

### Bước 1 — Types: `src/types/features/<module>.type.ts`
Khai báo và export qua `src/types/features/index.ts`.
```ts
export type TCourse = { id: string; title: string; /* ...khớp DTO backend */ };
export type TGetListCourseParams = TBaseListParams & { search?: string };
export type TGetListCourseResponse = TPaginated<TCourse>;   // { items, meta }
export type TCoursePayload = Partial<Pick<TCourse, 'title'>>;
```
> Import base type trực tiếp: `import { TBaseListParams } from '@/types/base/params'` (hoặc `@/types/base`).

### Bước 2 — Endpoint: `src/config/api/end-point.ts`
```ts
export const COURSE_ENDPOINT = { base: 'courses' };
// nested: detailBySlug: (slug: string) => `courses/slug/${slug}`
```

### Bước 3 — Query keys: `src/constants/keys/query-key.ts`
```ts
export const COURSE_QUERY_KEYS = {
  getListCourse: 'getListCourse',
  getCourseById: 'getCourseById',
} as const;
```

### Bước 4 — Service: `src/services/<module>.service.ts`
```ts
import { api } from '@/config/api/axios-client';
import { COURSE_ENDPOINT } from '@/config/api/end-point';

export const CourseService = {
  getList(params?: TGetListCourseParams) {
    return api.get<TGetListCourseResponse>(COURSE_ENDPOINT.base, { params });
  },
  getById(id: string) {
    return api.get<TCourse>(`${COURSE_ENDPOINT.base}/${id}`);
  },
};
```

### Bước 5 — Hook: `src/hooks/features/use-<module>.hook.ts`
```ts
export const useGetListCourse = (params?: TGetListCourseParams) =>
  useQuery({
    queryKey: [COURSE_QUERY_KEYS.getListCourse, params],
    queryFn: () => CourseService.getList(params),
  });

export const useGetCourseById = (id: string) =>
  useQuery({
    queryKey: [COURSE_QUERY_KEYS.getCourseById, id],
    queryFn: () => CourseService.getById(id),
    enabled: Boolean(id),
  });
```
- queryKey LUÔN là mảng: `[KEY, params]` cho list, `[KEY, id]` cho detail.
- **Mutation `onSuccess`:** create → invalidate list; update → invalidate **cả list lẫn detail** (`[KEY.getById, id]`); delete → invalidate list + `removeQueries` detail. (Tránh form hiển thị cache cũ.)

### Bước 6 — Feature UI: `src/features/<module>/`
- `index.tsx` (hoặc `<Module>Screen`): gọi hook, render bằng custom UI ở `@/components/ui` + `@/theme`. KHÔNG hardcode màu/size — dùng `theme`.
- List phân trang server: giữ `page`/`limit` ở state, truyền vào hook; đọc `data.data.items` + `data.data.meta`.
- Component dùng lại nhiều nơi → đưa vào `@/components/ui`.

### Bước 7 — Đăng ký màn hình vào navigation
- Thêm screen vào `src/navigation/RootNavigator.tsx` (hoặc stack con tương ứng) + khai param vào `RootStackParamList`.

### Bước 8 — Verify
`npx tsc --noEmit` → `npx eslint "src/**/*.{ts,tsx}"` → (tùy chọn) `npx react-native bundle ... ` để chắc import/alias resolve.

---

## 4. Gotchas (RN-specific)

1. **Token storage = secure (react-native-keychain).** Lưu vào iOS Keychain / Android Keystore (KHÔNG dùng AsyncStorage cho token vì không mã hoá). `tokenStorage` async (request interceptor `async`). Đổi backend lưu trữ chỉ sửa `src/lib/storage.ts`. Là native module → đổi xong phải `pod install` + **rebuild app** (reload Metro không đủ).
2. **Env theo platform + build.** Android emulator gọi host qua `http://10.0.2.2:8000` (KHÔNG `localhost`); iOS simulator dùng `localhost`. `API_URL` có `__DEV__` guard → release build trỏ `PROD_API_URL` (TODO: domain thật), KHÔNG trỏ localhost. Định danh store (`APP_STORE_ID`, `ANDROID_PACKAGE`) cũng tập trung ở `src/config/env.ts`. Sửa env ở 1 nơi này.
3. **APP_VERSION** đang hardcode trong `env.ts` — thay bằng `react-native-device-info` `getVersion()` để khớp build thật (giá trị này feed thẳng vào VersionGate).
4. **Bootstrap gates (thứ tự trong App.tsx):** `AppProviders` → `VersionGate` → `HydrationGate` → `RootNavigator`.
   - **VersionGate** (fail-open): lỗi mạng KHÔNG chặn user; chỉ chặn khi `mustUpdate === true`.
   - **HydrationGate**: gọi `authStore.hydrate()` 1 lần lúc khởi động (đọc token → set `isAuthenticated`) trước khi render navigator → Bước 2 không bị nháy màn login.
5. **401 auto-refresh:** interceptor tự refresh cho mọi route trừ `NO_REFRESH_PATHS` (refresh/login/register/verify-otp/resend-otp). `auth/me` & `auth/logout` VẪN được refresh.
6. **Native modules cần link:** sau khi `npm install` lib có native code (async-storage, screens, safe-area-context) → iOS phải `cd ios && bundle exec pod install`. Android autolink khi build gradle.
7. **api wrapper trả `ApiSuccessResponse<T>`** (khác sorano-admin trả union `ApiResponse<T>`) vì interceptor đã reject lỗi → đọc thẳng `res.data`, không cần narrow `success`.
8. **Lỗi:** mọi lỗi từ `api.*` là `ApiError { message, statusCode, errors }`. Bắt trong `onError`/try-catch và hiện `error.message`.

---

## 5. Lệnh chạy

```bash
# Cài deps
npm install
# iOS: link native pods (lần đầu & mỗi khi thêm native lib)
cd ios && bundle install && bundle exec pod install && cd ..
# Metro
npm start
# Chạy app
npm run android      # cần Android emulator/đã set 10.0.2.2 cho API
npm run ios          # iOS simulator
```

> Backend chạy ở `sorano-be` (port 8000). Đảm bảo backend đang chạy trước khi mở app (VersionGate gọi `app-versions/check` lúc khởi động).

---

## 6. Mẫu tham chiếu
- **`app-version`** — module đơn giản đọc-API + gate khởi động: [types](src/types/features/app-version.type.ts) · [service](src/services/app-version.service.ts) · [hook](src/hooks/features/use-app-version.hook.ts) · [feature](src/features/app-version/VersionGate.tsx).
- **`auth`** — mẫu **form (RHF + zod) + nhiều màn + điều hướng theo phiên**: [schema](src/features/auth/schemas/auth.schema.ts) · [hooks (mutation→signIn)](src/hooks/features/use-auth.hook.ts) · [screens](src/features/auth/screens) · [AuthLayout](src/features/auth/components/AuthLayout.tsx) · [navigation](src/navigation/AuthNavigator.tsx).
- **UI dùng chung**: [AppTextInput](src/components/ui/AppTextInput.tsx) · [OtpInput](src/components/ui/OtpInput.tsx) · [AppButton](src/components/ui/AppButton.tsx).
- **API layer:** [axios-client](src/config/api/axios-client.ts) · [auth.store](src/store/auth.store.ts) · [storage](src/lib/storage.ts).

### Gotcha auth
- **`verify-otp` KHÔNG trả token** (chỉ `{ message, emailVerified }`) → sau xác thực phải điều hướng sang **Login**, KHÔNG `signIn`. `signIn` chỉ gắn với `login` (& refresh) — nơi thật sự phát token.
- Sau `register`, backend đã khóa rate-limit OTP 60s → màn VerifyOtp khởi tạo cooldown = 60 ngay (đừng cho bấm "Gửi lại" liền → 429).
- **UI**: KHÔNG dùng gradient/shadow. Dùng `theme` (màu phẳng + border + spacing). Text mang nội dung tối thiểu `colors.textMuted` (đạt AA); `placeholder` chỉ cho placeholder/disabled.
