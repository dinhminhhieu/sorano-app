import type { TBaseListParams, TPaginated } from '@/types/base';
import type { TDifficultyRef, TRef } from '@/types/common';

/** ── Course ────────────────────────────────────────── */
export type TCourse = {
  id: string;
  title: string;
  slug: string;
  subtitle: string | null;
  description: string | null;
  thumbnailUrl: string | null;
  coverImageUrl: string | null;
  previewVideo: string | null;
  skillId: string | null;
  skill: TRef | null;
  durationMinutes: number;
  totalUnits: number;
  totalLessons: number;
  difficultyId: string | null;
  difficulty: TDifficultyRef | null;
  order: number;
  rating: number;
  reviewCount: number;
  enrollmentCount: number;
  isPublished: boolean;
  publishedAt: string | null;
  isFeatured: boolean;
  levelId: string | null;
  status: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
};

export type TGetCoursesParams = TBaseListParams & {
  search?: string;
  levelId?: string;
  skillId?: string;
  isFeatured?: boolean;
};

export type TGetCoursesResponse = TPaginated<TCourse>;

/** ── Unit ──────────────────────────────────────────── */
export type TUnit = {
  id: string;
  courseId: string;
  title: string;
  description: string | null;
  imageUrl: string | null;
  order: number;
  isLocked: boolean;
  status: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
};

export type TGetUnitsParams = TBaseListParams & {
  courseId?: string;
};

export type TGetUnitsResponse = TPaginated<TUnit>;

/** ── Lesson ────────────────────────────────────────── */
export type TLesson = {
  id: string;
  unitId: string;
  title: string;
  slug: string;
  description: string | null;
  typeId: string | null;
  type: TRef | null;
  skillId: string | null;
  skill: TRef | null;
  thumbnailUrl: string | null;
  videoUrl: string | null;
  audioUrl: string | null;
  subtitleUrl: string | null;
  content: string | null;
  duration: number;
  xpReward: number;
  coinReward: number;
  order: number;
  isPreview: boolean;
  isLocked: boolean;
  passingScore: number;
  status: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
};

export type TGetLessonsParams = TBaseListParams & {
  unitId?: string;
  typeId?: string;
  skillId?: string;
};

export type TGetLessonsResponse = TPaginated<TLesson>;
