import type { TBaseListParams, TPaginated } from '@/types/base';
import type { TProgressStatus, TRef } from '@/types/common';

/** ── Enrollment ────────────────────────────────────── */
export type TEnrollmentCourseSummary = {
  id: string;
  title: string;
  slug: string;
  thumbnailUrl: string | null;
  skill: TRef | null;
  totalLessons: number;
};

export type TEnrollment = {
  id: string;
  userId: string;
  courseId: string;
  status: TProgressStatus;
  progress: number;
  enrolledAt: string;
  startedAt: string | null;
  completedAt: string | null;
  expiresAt: string | null;
  lastAccessedAt: string | null;
  certificateUrl: string | null;
  course?: TEnrollmentCourseSummary;
};

export type TEnrollPayload = {
  courseId: string;
};

export type TGetEnrollmentsParams = TBaseListParams & {
  status?: TProgressStatus;
};

export type TGetEnrollmentsResponse = TPaginated<TEnrollment>;

/** ── Lesson Progress ───────────────────────────────── */
export type TLessonProgress = {
  id: string;
  userId: string;
  lessonId: string;
  status: TProgressStatus;
  score: number | null;
  bestScore: number | null;
  attempts: number;
  timeSpent: number;
  lastPosition: number;
  startedAt: string | null;
  completedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type TGetLessonProgressParams = TBaseListParams & {
  courseId?: string;
  status?: TProgressStatus;
};

export type TGetLessonProgressResponse = TPaginated<TLessonProgress>;

export type TUpdateLessonProgressPayload = {
  timeSpent?: number;
  lastPosition?: number;
};

export type TCompleteLessonPayload = {
  score?: number;
  timeSpent?: number;
};

/** ── Grammar Progress ──────────────────────────────── */
export type TGrammarProgress = {
  id: string;
  userId: string;
  lessonId: string;
  status: TProgressStatus;
  score: number | null;
  bestScore: number | null;
  attempts: number;
  timeSpent: number;
  startedAt: string | null;
  completedAt: string | null;
  createdAt: string;
  updatedAt: string;
};

export type TGetGrammarProgressParams = TBaseListParams & {
  status?: TProgressStatus;
};

export type TGetGrammarProgressResponse = TPaginated<TGrammarProgress>;

export type TCompleteGrammarPayload = {
  score?: number;
};
