/**
 * Endpoint path tương đối (axios baseURL đã có /api/v1). Mobile dùng route
 * client → KHÔNG prefix `admin/`. Mỗi feature 1 const <FEATURE>_ENDPOINT.
 */
export const AUTH_ENDPOINT = {
  base: 'auth',
  register: 'auth/register',
  verifyOtp: 'auth/verify-otp',
  resendOtp: 'auth/resend-otp',
  login: 'auth/login',
  refresh: 'auth/refresh',
  logout: 'auth/logout',
  me: 'auth/me',
} as const;

export const APP_VERSION_ENDPOINT = {
  base: 'app-versions',
  check: 'app-versions/check',
} as const;

export const ONBOARDING_ENDPOINT = { base: 'onboarding' } as const;

export const SYSTEM_SETTING_ENDPOINT = {
  public: 'system-settings/public',
} as const;

/** ── Group 1: account & device ────────────────────── */
export const USER_ENDPOINT = {
  base: 'users',
  me: 'users/me',
} as const;

export const DEVICE_ENDPOINT = {
  base: 'devices',
  byId: (id: string) => `devices/${id}`,
} as const;

export const NOTIFICATION_ENDPOINT = {
  base: 'notifications',
  unreadCount: 'notifications/unread-count',
  readAll: 'notifications/read-all',
  read: (id: string) => `notifications/${id}/read`,
} as const;

export const NOTIFICATION_SETTING_ENDPOINT = {
  base: 'notification-settings',
} as const;

/** ── Group 2: app config & static content ─────────── */
export const BANNER_ENDPOINT = {
  base: 'banners',
  view: (id: string) => `banners/${id}/view`,
  click: (id: string) => `banners/${id}/click`,
} as const;

export const ANNOUNCEMENT_ENDPOINT = {
  base: 'announcements',
  unreadCount: 'announcements/unread-count',
  byId: (id: string) => `announcements/${id}`,
  read: (id: string) => `announcements/${id}/read`,
} as const;

export const FAQ_ENDPOINT = {
  base: 'faqs',
  view: (id: string) => `faqs/${id}/view`,
} as const;

export const SKILL_ENDPOINT = {
  base: 'skills',
  bySlug: (slug: string) => `skills/slug/${slug}`,
  byId: (id: string) => `skills/${id}`,
} as const;

export const LESSON_TYPE_ENDPOINT = {
  base: 'lesson-types',
  bySlug: (slug: string) => `lesson-types/slug/${slug}`,
  byId: (id: string) => `lesson-types/${id}`,
} as const;

export const TOPIC_ENDPOINT = {
  base: 'topics',
  bySlug: (slug: string) => `topics/slug/${slug}`,
  byId: (id: string) => `topics/${id}`,
} as const;

export const DIFFICULTY_ENDPOINT = {
  base: 'difficulties',
  bySlug: (slug: string) => `difficulties/slug/${slug}`,
  byId: (id: string) => `difficulties/${id}`,
} as const;

export const LEVEL_ENDPOINT = {
  base: 'levels',
  byId: (id: string) => `levels/${id}`,
} as const;

/** ── Group 3: catalog tree ────────────────────────── */
export const COURSE_ENDPOINT = {
  base: 'courses',
  bySlug: (slug: string) => `courses/slug/${slug}`,
  byId: (id: string) => `courses/${id}`,
} as const;

export const UNIT_ENDPOINT = {
  base: 'units',
  byId: (id: string) => `units/${id}`,
} as const;

export const LESSON_ENDPOINT = {
  base: 'lessons',
  byId: (id: string) => `lessons/${id}`,
} as const;

/** ── Group 4: materials by skill ──────────────────── */
export const VOCABULARY_ENDPOINT = {
  base: 'vocabularies',
  byId: (id: string) => `vocabularies/${id}`,
} as const;

export const GRAMMAR_CATEGORY_ENDPOINT = {
  base: 'grammar-categories',
  bySlug: (slug: string) => `grammar-categories/slug/${slug}`,
  byId: (id: string) => `grammar-categories/${id}`,
} as const;

export const GRAMMAR_LESSON_ENDPOINT = {
  base: 'grammar-lessons',
  bySlug: (slug: string) => `grammar-lessons/slug/${slug}`,
  byId: (id: string) => `grammar-lessons/${id}`,
} as const;

export const READING_PASSAGE_ENDPOINT = {
  base: 'reading-passages',
  byId: (id: string) => `reading-passages/${id}`,
} as const;

export const LISTENING_TRACK_ENDPOINT = {
  base: 'listening-tracks',
  byId: (id: string) => `listening-tracks/${id}`,
} as const;

export const SPEAKING_PROMPT_ENDPOINT = {
  base: 'speaking-prompts',
  byId: (id: string) => `speaking-prompts/${id}`,
} as const;

export const WRITING_PROMPT_ENDPOINT = {
  base: 'writing-prompts',
  byId: (id: string) => `writing-prompts/${id}`,
} as const;

/** ── Group 5: progress ────────────────────────────── */
export const ENROLLMENT_ENDPOINT = {
  base: 'enrollments',
  byCourse: (courseId: string) => `enrollments/course/${courseId}`,
} as const;

export const LESSON_PROGRESS_ENDPOINT = {
  base: 'lesson-progress',
  byLesson: (lessonId: string) => `lesson-progress/${lessonId}`,
  start: (lessonId: string) => `lesson-progress/${lessonId}/start`,
  complete: (lessonId: string) => `lesson-progress/${lessonId}/complete`,
} as const;

export const GRAMMAR_PROGRESS_ENDPOINT = {
  base: 'grammar-progress',
  byLesson: (lessonId: string) => `grammar-progress/${lessonId}`,
  start: (lessonId: string) => `grammar-progress/${lessonId}/start`,
  complete: (lessonId: string) => `grammar-progress/${lessonId}/complete`,
} as const;

/** ── Group 6: exercises & tests ───────────────────── */
export const EXERCISE_ATTEMPT_ENDPOINT = {
  base: 'exercise-attempts',
  start: 'exercise-attempts/start',
  submit: (id: string) => `exercise-attempts/${id}/submit`,
  byId: (id: string) => `exercise-attempts/${id}`,
} as const;

export const TEST_ATTEMPT_ENDPOINT = {
  base: 'test-attempts',
  start: 'test-attempts/start',
  submit: (id: string) => `test-attempts/${id}/submit`,
  byId: (id: string) => `test-attempts/${id}`,
} as const;

/** ── Group 7: submissions & grading ───────────────── */
export const AUDIO_SUBMISSION_ENDPOINT = {
  base: 'audio-submissions',
  mine: 'audio-submissions/me',
  byId: (id: string) => `audio-submissions/${id}`,
} as const;

export const WRITING_SUBMISSION_ENDPOINT = {
  base: 'writing-submissions',
  mine: 'writing-submissions/me',
  byId: (id: string) => `writing-submissions/${id}`,
} as const;

export const GRADING_SESSION_ENDPOINT = {
  byId: (id: string) => `grading-sessions/${id}`,
} as const;

/** ── Group 8: media ───────────────────────────────── */
export const MEDIA_ENDPOINT = {
  upload: 'media/upload',
} as const;
