import type { TBaseListParams, TPaginated } from '@/types/base';
import type {
  TAccentType,
  TDifficultyRef,
  TPartOfSpeech,
} from '@/types/common';

/** ── Vocabulary ────────────────────────────────────── */
export type TVocabularyDefinition = {
  id: string;
  definition: string;
  translation: string | null;
  example: string | null;
  exampleTranslation: string | null;
  exampleAudioUrl: string | null;
  order: number;
};

export type TVocabularyMeaning = {
  id: string;
  partOfSpeech: TPartOfSpeech;
  synonyms: string[];
  antonyms: string[];
  order: number;
  definitions: TVocabularyDefinition[];
};

export type TVocabulary = {
  id: string;
  topicId: string;
  word: string;
  translation: string | null;
  phonetic: string | null;
  imageUrl: string | null;
  audioUrlUs: string | null;
  audioUrlUk: string | null;
  audioUrlAu: string | null;
  levelId: string | null;
  status: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
  /** Chỉ trả về ở endpoint detail. */
  meanings?: TVocabularyMeaning[];
};

export type TGetVocabulariesParams = TBaseListParams & {
  topicId?: string;
  levelId?: string;
  search?: string;
};

export type TGetVocabulariesResponse = TPaginated<TVocabulary>;

/** ── Grammar ───────────────────────────────────────── */
export type TGrammarCategory = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  iconUrl: string | null;
  order: number;
  status: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
};

export type TGrammarLesson = {
  id: string;
  categoryId: string;
  title: string;
  slug: string;
  summary: string | null;
  content: string;
  imageUrl: string | null;
  videoUrl: string | null;
  order: number;
  xpReward: number;
  levelId: string | null;
  status: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
};

export type TGetGrammarLessonsParams = {
  categoryId?: string;
  levelId?: string;
};

/** ── Reading ───────────────────────────────────────── */
export type TReadingPassage = {
  id: string;
  title: string;
  content: string;
  translation: string | null;
  audioUrl: string | null;
  imageUrl: string | null;
  source: string | null;
  wordCount: number;
  readingTime: number;
  levelId: string | null;
  topicId: string | null;
  status: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
};

export type TGetReadingPassagesParams = {
  levelId?: string;
  topicId?: string;
};

/** ── Listening ─────────────────────────────────────── */
export type TListeningTrack = {
  id: string;
  title: string;
  audioUrl: string;
  transcript: string | null;
  translation: string | null;
  subtitleUrl: string | null;
  imageUrl: string | null;
  duration: number;
  accent: TAccentType;
  speakerCount: number;
  levelId: string | null;
  topicId: string | null;
  status: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
};

export type TGetListeningTracksParams = {
  levelId?: string;
  topicId?: string;
  accent?: TAccentType;
};

/** ── Speaking ──────────────────────────────────────── */
export type TSpeakingPrompt = {
  id: string;
  title: string;
  promptText: string;
  translation: string | null;
  sampleAudioUrl: string | null;
  imageUrl: string | null;
  context: string | null;
  difficultyId: string | null;
  difficulty: TDifficultyRef | null;
  maxDuration: number;
  minDuration: number;
  status: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
};

export type TGetSpeakingPromptsParams = {
  difficultyId?: string;
};

/** ── Writing ───────────────────────────────────────── */
export type TWritingPrompt = {
  id: string;
  title: string;
  promptText: string;
  translation: string | null;
  sampleAnswer: string | null;
  type: string | null;
  minWords: number;
  maxWords: number;
  timeLimit: number | null;
  difficultyId: string | null;
  difficulty: TDifficultyRef | null;
  status: boolean;
  isDeleted: boolean;
  createdAt: string;
  updatedAt: string;
};

export type TGetWritingPromptsParams = {
  type?: string;
  difficultyId?: string;
};
