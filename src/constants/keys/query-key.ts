/** React Query keys theo từng feature (value = chính tên key, camelCase). */
export const AUTH_QUERY_KEYS = {
  getMe: 'getMe',
} as const;

export const APP_VERSION_QUERY_KEYS = {
  checkAppVersion: 'checkAppVersion',
} as const;

export const ONBOARDING_QUERY_KEYS = {
  getOnboarding: 'getOnboarding',
} as const;

export const SYSTEM_SETTING_QUERY_KEYS = {
  getPublicSettings: 'getPublicSettings',
} as const;

export const USER_QUERY_KEYS = {
  getMe: 'getMe',
} as const;

export const DEVICE_QUERY_KEYS = {
  getMyDevices: 'getMyDevices',
} as const;

export const NOTIFICATION_QUERY_KEYS = {
  getList: 'getNotifications',
  unreadCount: 'getNotificationUnreadCount',
  getSettings: 'getNotificationSettings',
} as const;

export const BANNER_QUERY_KEYS = {
  getBanners: 'getBanners',
} as const;

export const ANNOUNCEMENT_QUERY_KEYS = {
  getList: 'getAnnouncements',
  unreadCount: 'getAnnouncementUnreadCount',
  byId: 'getAnnouncementById',
} as const;

export const FAQ_QUERY_KEYS = {
  getFaqs: 'getFaqs',
} as const;

export const SKILL_QUERY_KEYS = {
  getList: 'getSkills',
  bySlug: 'getSkillBySlug',
  byId: 'getSkillById',
} as const;

export const LESSON_TYPE_QUERY_KEYS = {
  getList: 'getLessonTypes',
  bySlug: 'getLessonTypeBySlug',
  byId: 'getLessonTypeById',
} as const;

export const TOPIC_QUERY_KEYS = {
  getList: 'getTopics',
  bySlug: 'getTopicBySlug',
  byId: 'getTopicById',
} as const;

export const DIFFICULTY_QUERY_KEYS = {
  getList: 'getDifficulties',
  bySlug: 'getDifficultyBySlug',
  byId: 'getDifficultyById',
} as const;

export const LEVEL_QUERY_KEYS = {
  getList: 'getLevels',
  byId: 'getLevelById',
} as const;

export const COURSE_QUERY_KEYS = {
  getList: 'getListCourse',
  bySlug: 'getCourseBySlug',
  byId: 'getCourseById',
} as const;

export const UNIT_QUERY_KEYS = {
  getList: 'getListUnit',
  byId: 'getUnitById',
} as const;

export const LESSON_QUERY_KEYS = {
  getList: 'getListLesson',
  byId: 'getLessonById',
} as const;

export const VOCABULARY_QUERY_KEYS = {
  getList: 'getListVocabulary',
  byId: 'getVocabularyById',
} as const;

export const GRAMMAR_CATEGORY_QUERY_KEYS = {
  getList: 'getListGrammarCategory',
  bySlug: 'getGrammarCategoryBySlug',
  byId: 'getGrammarCategoryById',
} as const;

export const GRAMMAR_LESSON_QUERY_KEYS = {
  getList: 'getListGrammarLesson',
  bySlug: 'getGrammarLessonBySlug',
  byId: 'getGrammarLessonById',
} as const;

export const READING_PASSAGE_QUERY_KEYS = {
  getList: 'getListReadingPassage',
  byId: 'getReadingPassageById',
} as const;

export const LISTENING_TRACK_QUERY_KEYS = {
  getList: 'getListListeningTrack',
  byId: 'getListeningTrackById',
} as const;

export const SPEAKING_PROMPT_QUERY_KEYS = {
  getList: 'getListSpeakingPrompt',
  byId: 'getSpeakingPromptById',
} as const;

export const WRITING_PROMPT_QUERY_KEYS = {
  getList: 'getListWritingPrompt',
  byId: 'getWritingPromptById',
} as const;

export const ENROLLMENT_QUERY_KEYS = {
  getList: 'getListEnrollment',
  byCourse: 'getEnrollmentByCourse',
} as const;

export const LESSON_PROGRESS_QUERY_KEYS = {
  getList: 'getListLessonProgress',
  byLesson: 'getLessonProgressByLesson',
} as const;

export const GRAMMAR_PROGRESS_QUERY_KEYS = {
  getList: 'getListGrammarProgress',
  byLesson: 'getGrammarProgressByLesson',
} as const;

export const EXERCISE_ATTEMPT_QUERY_KEYS = {
  getList: 'getListExerciseAttempt',
  byId: 'getExerciseAttemptById',
} as const;

export const TEST_ATTEMPT_QUERY_KEYS = {
  getList: 'getListTestAttempt',
  byId: 'getTestAttemptById',
} as const;

export const AUDIO_SUBMISSION_QUERY_KEYS = {
  getMine: 'getMineAudioSubmission',
  byId: 'getAudioSubmissionById',
} as const;

export const WRITING_SUBMISSION_QUERY_KEYS = {
  getMine: 'getMineWritingSubmission',
  byId: 'getWritingSubmissionById',
} as const;

export const GRADING_SESSION_QUERY_KEYS = {
  byId: 'getGradingSessionById',
} as const;
