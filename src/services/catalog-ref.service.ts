import { api } from '@/config/api/axios-client';
import {
  SKILL_ENDPOINT,
  LESSON_TYPE_ENDPOINT,
  TOPIC_ENDPOINT,
  DIFFICULTY_ENDPOINT,
  LEVEL_ENDPOINT,
} from '@/config/api/end-point';
import type {
  TDifficulty,
  TLevel,
  TLessonType,
  TSkill,
  TTopic,
} from '@/types/features/content-static.type';

export const SkillService = {
  getList() {
    return api.get<TSkill[]>(SKILL_ENDPOINT.base);
  },
  getBySlug(slug: string) {
    return api.get<TSkill>(SKILL_ENDPOINT.bySlug(slug));
  },
  getById(id: string) {
    return api.get<TSkill>(SKILL_ENDPOINT.byId(id));
  },
};

export const LessonTypeService = {
  getList() {
    return api.get<TLessonType[]>(LESSON_TYPE_ENDPOINT.base);
  },
  getBySlug(slug: string) {
    return api.get<TLessonType>(LESSON_TYPE_ENDPOINT.bySlug(slug));
  },
  getById(id: string) {
    return api.get<TLessonType>(LESSON_TYPE_ENDPOINT.byId(id));
  },
};

export const TopicService = {
  getList() {
    return api.get<TTopic[]>(TOPIC_ENDPOINT.base);
  },
  getBySlug(slug: string) {
    return api.get<TTopic>(TOPIC_ENDPOINT.bySlug(slug));
  },
  getById(id: string) {
    return api.get<TTopic>(TOPIC_ENDPOINT.byId(id));
  },
};

export const DifficultyService = {
  getList() {
    return api.get<TDifficulty[]>(DIFFICULTY_ENDPOINT.base);
  },
  getBySlug(slug: string) {
    return api.get<TDifficulty>(DIFFICULTY_ENDPOINT.bySlug(slug));
  },
  getById(id: string) {
    return api.get<TDifficulty>(DIFFICULTY_ENDPOINT.byId(id));
  },
};

export const LevelService = {
  getList() {
    return api.get<TLevel[]>(LEVEL_ENDPOINT.base);
  },
  getById(id: string) {
    return api.get<TLevel>(LEVEL_ENDPOINT.byId(id));
  },
};
