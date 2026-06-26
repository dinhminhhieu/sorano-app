import type { TBaseListParams, TPaginated } from '@/types/base';
import type {
  TAttemptStatus,
  TQuestionType,
  TScoringMode,
  TTestType,
} from '@/types/common';

/** ── Exercise Attempts ─────────────────────────────── */
export type TAttemptOption = {
  id: string;
  content: string;
  imageUrl: string | null;
  audioUrl: string | null;
  order: number;
};

export type TAttemptQuestion = {
  id: string;
  type: TQuestionType;
  content: string;
  translation: string | null;
  imageUrl: string | null;
  audioUrl: string | null;
  videoUrl: string | null;
  hint: string | null;
  points: number;
  order: number;
  options: TAttemptOption[];
};

export type TExercisePlayExercise = {
  id: string;
  title: string;
  description: string | null;
  instructions: string | null;
  skillId: string | null;
  timeLimit: number | null;
  passingScore: number;
  shuffleQuestions: boolean;
};

export type TExerciseAttempt = {
  id: string;
  userId: string;
  exerciseId: string;
  status: TAttemptStatus;
  score: number | null;
  maxScore: number | null;
  correctCount: number;
  totalCount: number;
  timeSpent: number;
  isPassed: boolean;
  startedAt: string;
  submittedAt: string | null;
};

export type TExercisePlay = {
  attempt: TExerciseAttempt;
  exercise: TExercisePlayExercise;
  questions: TAttemptQuestion[];
};

export type TStartExercisePayload = {
  exerciseId: string;
};

export type TSubmitAnswer = {
  questionId: string;
  selectedOptionIds?: string[];
  answerText?: string;
  metadata?: Record<string, unknown>;
  timeSpent?: number;
};

export type TSubmitExercisePayload = {
  timeSpent?: number;
  answers: TSubmitAnswer[];
};

export type TGradedAnswer = {
  questionId: string;
  type: TQuestionType;
  isCorrect: boolean;
  autoGraded: boolean;
  pointsEarned: number;
  selectedOptionIds: string[];
  answerText: string | null;
  correctOptionIds: string[];
  correctAnswer: string | null;
  explanation: string | null;
};

export type TExerciseAttemptResult = {
  attempt: TExerciseAttempt;
  answers: TGradedAnswer[];
};

export type TGetExerciseAttemptsParams = TBaseListParams & {
  exerciseId?: string;
  status?: TAttemptStatus;
};

export type TGetExerciseAttemptsResponse = TPaginated<TExerciseAttempt>;

/** ── Test Attempts ─────────────────────────────────── */
export type TTestPlayOption = TAttemptOption;

export type TTestPlayQuestion = TAttemptQuestion;

export type TTestPlaySection = {
  id: string;
  name: string;
  description: string | null;
  skillId: string | null;
  durationMinutes: number;
  order: number;
  instructions: string | null;
  shuffleQuestions: boolean;
  scoringMode: TScoringMode;
  questions: TTestPlayQuestion[];
};

export type TTestPlayTest = {
  id: string;
  title: string;
  description: string | null;
  type: TTestType;
  durationMinutes: number;
  totalQuestions: number;
  passingScore: number;
  shuffleQuestions: boolean;
};

export type TTestAttempt = {
  id: string;
  userId: string;
  testId: string;
  status: TAttemptStatus;
  score: number | null;
  maxScore: number | null;
  correctCount: number;
  totalCount: number;
  timeSpent: number;
  isPassed: boolean;
  scaledScore: number | null;
  levelResult: string | null;
  startedAt: string;
  submittedAt: string | null;
  expiresAt: string | null;
};

export type TTestPlay = {
  attempt: TTestAttempt;
  test: TTestPlayTest;
  sections: TTestPlaySection[];
};

export type TStartTestPayload = {
  testId: string;
};

export type TSubmitTestAnswer = {
  questionId: string;
  selectedOptionIds?: string[];
  answerText?: string;
  audioUrl?: string;
  transcript?: string;
  duration?: number;
  metadata?: Record<string, unknown>;
  timeSpent?: number;
};

export type TSubmitTestPayload = {
  timeSpent?: number;
  answers: TSubmitTestAnswer[];
};

export type TTestSectionResult = {
  id: string;
  testSectionId: string;
  score: number;
  maxScore: number;
  correctCount: number;
  totalCount: number;
  timeSpent: number;
};

export type TTestAttemptResult = {
  attempt: TTestAttempt;
  sectionResults: TTestSectionResult[];
};

export type TGetTestAttemptsParams = TBaseListParams & {
  testId?: string;
  status?: TAttemptStatus;
};

export type TGetTestAttemptsResponse = TPaginated<TTestAttempt>;
