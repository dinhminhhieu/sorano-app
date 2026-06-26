export type AuthStackParamList = {
  Onboarding: undefined;
  Login: { email?: string; verified?: boolean } | undefined;
  Register: undefined;
  VerifyOtp: { email: string };
};

export type MainTabParamList = {
  HomeTab: undefined;
  CourseTab: undefined;
  SkillsTab: undefined;
  ProfileTab: undefined;
};

/** Màn hình con trong Home stack (tab Home). */
export type HomeStackParamList = {
  Home: undefined;
  Notifications: undefined;
  AnnouncementDetail: { id: string };
  Faq: undefined;
};

/** Màn hình con trong Course stack (tab Course). */
export type CourseStackParamList = {
  CourseList: undefined;
  CourseDetail: { courseId: string } | { slug: string };
  UnitLessons: { unitId: string; unitTitle: string };
  LessonDetail: { lessonId: string };
  ExercisePlay: { exerciseId: string };
  ExerciseResult: { attemptId: string };
  TestPlay: { testId: string };
  TestResult: { attemptId: string };
};

/** Màn hình con trong Skills stack (tab Skills). */
export type SkillsStackParamList = {
  SkillsHome: undefined;
  VocabularyList: undefined;
  VocabularyDetail: { id: string };
  GrammarCategoryList: undefined;
  GrammarLessonList: { categoryId: string; categoryName: string };
  GrammarLessonDetail: { id: string } | { slug: string };
  ReadingList: undefined;
  ReadingDetail: { id: string };
  ListeningList: undefined;
  ListeningDetail: { id: string };
  SpeakingList: undefined;
  SpeakingDetail: { id: string };
  WritingList: undefined;
  WritingDetail: { id: string };
};

/** Màn hình con trong Profile stack (tab Profile). */
export type ProfileStackParamList = {
  Profile: undefined;
  EditProfile: undefined;
  MyEnrollments: undefined;
  Settings: undefined;
  NotificationSettings: undefined;
  MySubmissions: undefined;
  SubmissionDetail: { id: string; type: 'writing' | 'audio' };
  GradingResult: { id: string };
  Faq: undefined;
};

export type RootStackParamList = AuthStackParamList;

/** App navigation type: lấy param type từ tên screen & stack. */
export type AppStackParamList = {
  Auth: AuthStackParamList;
  Main: MainTabParamList & {
    Home: HomeStackParamList;
    Course: CourseStackParamList;
    Skills: SkillsStackParamList;
    Profile: ProfileStackParamList;
  };
};
