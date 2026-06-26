import type { TBaseListParams, TPaginated } from '@/types/base';
import type { TRef, TUnreadCount } from '@/types/common';

/** ── Banners ───────────────────────────────────────── */
export type TBanner = {
  id: string;
  title: string;
  imageUrl: string;
  mobileImageUrl: string | null;
  description: string | null;
  link: string | null;
  position: string | null;
  order: number;
  startAt: string | null;
  endAt: string | null;
  isActive: boolean;
  clickCount: number;
  viewCount: number;
  createdAt: string;
  updatedAt: string;
};

export type TBannerCounter = {
  id: string;
  viewCount: number;
  clickCount: number;
};

export type TGetBannersParams = {
  position?: string;
};

/** ── Announcements ─────────────────────────────────── */
export type TAnnouncement = {
  id: string;
  title: string;
  content: string;
  type: string | null;
  audience: string | null;
  isPinned: boolean;
  isActive: boolean;
  startAt: string | null;
  endAt: string | null;
  createdBy: string | null;
  createdAt: string;
  updatedAt: string;
};

export type TAnnouncementClient = TAnnouncement & { isRead: boolean };

export type TGetAnnouncementsParams = TBaseListParams;

export type TGetAnnouncementsResponse = TPaginated<TAnnouncementClient>;

/** ── FAQs ──────────────────────────────────────────── */
export type TFaq = {
  id: string;
  question: string;
  answer: string;
  category: string | null;
  order: number;
  viewCount: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export type TFaqCounter = {
  id: string;
  viewCount: number;
};

export type TGetFaqsParams = {
  category?: string;
  search?: string;
};

/** ── Skills / LessonTypes / Topics / Difficulties / Levels ── */
export type TSkill = TRef & {
  description: string | null;
  order: number;
  status: boolean;
  createdAt: string;
  updatedAt: string;
};

export type TLessonType = TRef & {
  description: string | null;
  order: number;
  status: boolean;
  createdAt: string;
  updatedAt: string;
};

export type TTopic = TRef & {
  imageUrl: string;
  description: string | null;
  order: number;
  status: boolean;
  createdAt: string;
  updatedAt: string;
};

export type TDifficulty = TRef & {
  value: number;
  description: string | null;
  order: number;
  status: boolean;
  createdAt: string;
  updatedAt: string;
};

export type TLevel = {
  id: string;
  cefrLevel: string;
  name: string;
  description: string | null;
  toeicScoreMin: number | null;
  toeicScoreMax: number | null;
  ieltsMin: number | null;
  ieltsMax: number | null;
  order: number;
  status: boolean;
  createdAt: string;
  updatedAt: string;
};

export type { TUnreadCount };
