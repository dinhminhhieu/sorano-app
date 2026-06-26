import type { TRole } from '@/types/common';

/** Khớp `AuthUserDto` backend (GET /auth/me trả rút gọn + User có thêm các flag). */
export type TUser = {
  id: string;
  email: string;
  displayName: string | null;
  username?: string | null;
  avatarUrl: string | null;
  bio?: string | null;
  phoneNumber?: string | null;
  role: TRole;
  isEmailVerified?: boolean;
  isActive?: boolean;
  levelId?: string | null;
  dailyGoalMinutes?: number;
  preferredAccent?: 'US' | 'UK' | 'AU' | 'CA' | 'IN' | 'MIX';
  createdAt?: string;
  updatedAt?: string;
};

export type TUpdateProfilePayload = {
  displayName?: string;
  avatarUrl?: string;
};

export type TUpdateProfileResponse = TUser;
