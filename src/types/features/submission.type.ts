import type { TBaseListParams, TPaginated } from '@/types/base';
import type { TGraderType } from '@/types/common';

/** ── Audio Submission (Speaking) ───────────────────── */
export type TAudioSubmission = {
  id: string;
  userId: string;
  speakingPromptId: string | null;
  questionId: string | null;
  testAttemptId: string | null;
  audioUrl: string;
  transcript: string | null;
  duration: number;
  createdAt: string;
};

export type TCreateAudioSubmissionPayload = {
  speakingPromptId?: string;
  questionId?: string;
  testAttemptId?: string;
  audioUrl: string;
  transcript?: string;
  duration?: number;
};

export type TGetAudioSubmissionsParams = TBaseListParams;

export type TGetAudioSubmissionsResponse = TPaginated<TAudioSubmission>;

/** ── Writing Submission ────────────────────────────── */
export type TWritingSubmission = {
  id: string;
  userId: string;
  promptId: string | null;
  questionId: string | null;
  testAttemptId: string | null;
  content: string;
  wordCount: number;
  timeSpent: number;
  isDraft: boolean;
  submittedAt: string;
  updatedAt: string;
};

export type TCreateWritingSubmissionPayload = {
  promptId?: string;
  questionId?: string;
  testAttemptId?: string;
  content: string;
  wordCount?: number;
  timeSpent?: number;
  isDraft?: boolean;
};

export type TGetWritingSubmissionsParams = TBaseListParams;

export type TGetWritingSubmissionsResponse = TPaginated<TWritingSubmission>;

/** ── Grading Session ───────────────────────────────── */
export type TGradingSession = {
  id: string;
  writingSubmissionId: string | null;
  audioSubmissionId: string | null;
  rubricVersionId: string;
  overallScore: number | null;
  graderType: TGraderType;
  reviewerId: string | null;
  aiModel: string | null;
  comment: string | null;
  corrections: unknown;
  suggestions: string | null;
  testAttemptId: string | null;
  isPrimary: boolean;
  createdAt: string;
  updatedAt: string;
};
