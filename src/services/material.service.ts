import { api } from '@/config/api/axios-client';
import {
  VOCABULARY_ENDPOINT,
  GRAMMAR_CATEGORY_ENDPOINT,
  GRAMMAR_LESSON_ENDPOINT,
  READING_PASSAGE_ENDPOINT,
  LISTENING_TRACK_ENDPOINT,
  SPEAKING_PROMPT_ENDPOINT,
  WRITING_PROMPT_ENDPOINT,
} from '@/config/api/end-point';
import type {
  TGrammarCategory,
  TGrammarLesson,
  TGetGrammarLessonsParams,
  TGetListeningTracksParams,
  TGetReadingPassagesParams,
  TGetSpeakingPromptsParams,
  TGetVocabulariesParams,
  TGetVocabulariesResponse,
  TGetWritingPromptsParams,
  TListeningTrack,
  TReadingPassage,
  TSpeakingPrompt,
  TVocabulary,
  TWritingPrompt,
} from '@/types/features/material.type';

export const VocabularyService = {
  getList(params?: TGetVocabulariesParams) {
    return api.get<TGetVocabulariesResponse>(VOCABULARY_ENDPOINT.base, {
      params,
    });
  },
  getById(id: string) {
    return api.get<TVocabulary>(VOCABULARY_ENDPOINT.byId(id));
  },
};

export const GrammarCategoryService = {
  getList() {
    return api.get<TGrammarCategory[]>(GRAMMAR_CATEGORY_ENDPOINT.base);
  },
  getBySlug(slug: string) {
    return api.get<TGrammarCategory>(
      GRAMMAR_CATEGORY_ENDPOINT.bySlug(slug),
    );
  },
  getById(id: string) {
    return api.get<TGrammarCategory>(GRAMMAR_CATEGORY_ENDPOINT.byId(id));
  },
};

export const GrammarLessonService = {
  getList(params?: TGetGrammarLessonsParams) {
    return api.get<TGrammarLesson[]>(GRAMMAR_LESSON_ENDPOINT.base, {
      params,
    });
  },
  getBySlug(slug: string) {
    return api.get<TGrammarLesson>(GRAMMAR_LESSON_ENDPOINT.bySlug(slug));
  },
  getById(id: string) {
    return api.get<TGrammarLesson>(GRAMMAR_LESSON_ENDPOINT.byId(id));
  },
};

export const ReadingPassageService = {
  getList(params?: TGetReadingPassagesParams) {
    return api.get<TReadingPassage[]>(READING_PASSAGE_ENDPOINT.base, {
      params,
    });
  },
  getById(id: string) {
    return api.get<TReadingPassage>(READING_PASSAGE_ENDPOINT.byId(id));
  },
};

export const ListeningTrackService = {
  getList(params?: TGetListeningTracksParams) {
    return api.get<TListeningTrack[]>(LISTENING_TRACK_ENDPOINT.base, {
      params,
    });
  },
  getById(id: string) {
    return api.get<TListeningTrack>(LISTENING_TRACK_ENDPOINT.byId(id));
  },
};

export const SpeakingPromptService = {
  getList(params?: TGetSpeakingPromptsParams) {
    return api.get<TSpeakingPrompt[]>(SPEAKING_PROMPT_ENDPOINT.base, {
      params,
    });
  },
  getById(id: string) {
    return api.get<TSpeakingPrompt>(SPEAKING_PROMPT_ENDPOINT.byId(id));
  },
};

export const WritingPromptService = {
  getList(params?: TGetWritingPromptsParams) {
    return api.get<TWritingPrompt[]>(WRITING_PROMPT_ENDPOINT.base, {
      params,
    });
  },
  getById(id: string) {
    return api.get<TWritingPrompt>(WRITING_PROMPT_ENDPOINT.byId(id));
  },
};
