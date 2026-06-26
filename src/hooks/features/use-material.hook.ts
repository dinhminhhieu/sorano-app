import { useQuery } from '@tanstack/react-query';
import {
  VocabularyService,
  GrammarCategoryService,
  GrammarLessonService,
  ReadingPassageService,
  ListeningTrackService,
  SpeakingPromptService,
  WritingPromptService,
} from '@/services/material.service';
import {
  VOCABULARY_QUERY_KEYS,
  GRAMMAR_CATEGORY_QUERY_KEYS,
  GRAMMAR_LESSON_QUERY_KEYS,
  READING_PASSAGE_QUERY_KEYS,
  LISTENING_TRACK_QUERY_KEYS,
  SPEAKING_PROMPT_QUERY_KEYS,
  WRITING_PROMPT_QUERY_KEYS,
} from '@/constants/keys/query-key';
import type {
  TGetGrammarLessonsParams,
  TGetListeningTracksParams,
  TGetReadingPassagesParams,
  TGetSpeakingPromptsParams,
  TGetVocabulariesParams,
  TGetWritingPromptsParams,
} from '@/types/features/material.type';

/* ── Vocabulary ──────────────────────────────────── */
export const useGetVocabularies = (params?: TGetVocabulariesParams) =>
  useQuery({
    queryKey: [VOCABULARY_QUERY_KEYS.getList, params],
    queryFn: () => VocabularyService.getList(params),
  });

export const useGetVocabularyById = (id: string) =>
  useQuery({
    queryKey: [VOCABULARY_QUERY_KEYS.byId, id],
    queryFn: () => VocabularyService.getById(id),
    enabled: Boolean(id),
  });

/* ── Grammar ─────────────────────────────────────── */
export const useGetGrammarCategories = () =>
  useQuery({
    queryKey: [GRAMMAR_CATEGORY_QUERY_KEYS.getList],
    queryFn: () => GrammarCategoryService.getList(),
    staleTime: 1000 * 60 * 30,
  });

export const useGetGrammarLessons = (params?: TGetGrammarLessonsParams) =>
  useQuery({
    queryKey: [GRAMMAR_LESSON_QUERY_KEYS.getList, params],
    queryFn: () => GrammarLessonService.getList(params),
  });

export const useGetGrammarLessonById = (id: string) =>
  useQuery({
    queryKey: [GRAMMAR_LESSON_QUERY_KEYS.byId, id],
    queryFn: () => GrammarLessonService.getById(id),
    enabled: Boolean(id),
  });

/* ── Reading ──────────────────────────────────────── */
export const useGetReadingPassages = (params?: TGetReadingPassagesParams) =>
  useQuery({
    queryKey: [READING_PASSAGE_QUERY_KEYS.getList, params],
    queryFn: () => ReadingPassageService.getList(params),
  });

export const useGetReadingPassageById = (id: string) =>
  useQuery({
    queryKey: [READING_PASSAGE_QUERY_KEYS.byId, id],
    queryFn: () => ReadingPassageService.getById(id),
    enabled: Boolean(id),
  });

/* ── Listening ────────────────────────────────────── */
export const useGetListeningTracks = (params?: TGetListeningTracksParams) =>
  useQuery({
    queryKey: [LISTENING_TRACK_QUERY_KEYS.getList, params],
    queryFn: () => ListeningTrackService.getList(params),
  });

export const useGetListeningTrackById = (id: string) =>
  useQuery({
    queryKey: [LISTENING_TRACK_QUERY_KEYS.byId, id],
    queryFn: () => ListeningTrackService.getById(id),
    enabled: Boolean(id),
  });

/* ── Speaking ────────────────────────────────────── */
export const useGetSpeakingPrompts = (params?: TGetSpeakingPromptsParams) =>
  useQuery({
    queryKey: [SPEAKING_PROMPT_QUERY_KEYS.getList, params],
    queryFn: () => SpeakingPromptService.getList(params),
  });

export const useGetSpeakingPromptById = (id: string) =>
  useQuery({
    queryKey: [SPEAKING_PROMPT_QUERY_KEYS.byId, id],
    queryFn: () => SpeakingPromptService.getById(id),
    enabled: Boolean(id),
  });

/* ── Writing ─────────────────────────────────────── */
export const useGetWritingPrompts = (params?: TGetWritingPromptsParams) =>
  useQuery({
    queryKey: [WRITING_PROMPT_QUERY_KEYS.getList, params],
    queryFn: () => WritingPromptService.getList(params),
  });

export const useGetWritingPromptById = (id: string) =>
  useQuery({
    queryKey: [WRITING_PROMPT_QUERY_KEYS.byId, id],
    queryFn: () => WritingPromptService.getById(id),
    enabled: Boolean(id),
  });
