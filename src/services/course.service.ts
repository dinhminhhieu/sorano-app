import { api } from '@/config/api/axios-client';
import {
  COURSE_ENDPOINT,
  UNIT_ENDPOINT,
  LESSON_ENDPOINT,
} from '@/config/api/end-point';
import type {
  TCourse,
  TGetCoursesParams,
  TGetCoursesResponse,
  TGetLessonsParams,
  TGetLessonsResponse,
  TGetUnitsParams,
  TGetUnitsResponse,
  TLesson,
  TUnit,
} from '@/types/features/course.type';

export const CourseService = {
  getList(params?: TGetCoursesParams) {
    return api.get<TGetCoursesResponse>(COURSE_ENDPOINT.base, { params });
  },
  getBySlug(slug: string) {
    return api.get<TCourse>(COURSE_ENDPOINT.bySlug(slug));
  },
  getById(id: string) {
    return api.get<TCourse>(COURSE_ENDPOINT.byId(id));
  },
};

export const UnitService = {
  getList(params?: TGetUnitsParams) {
    return api.get<TGetUnitsResponse>(UNIT_ENDPOINT.base, { params });
  },
  getById(id: string) {
    return api.get<TUnit>(UNIT_ENDPOINT.byId(id));
  },
};

export const LessonService = {
  getList(params?: TGetLessonsParams) {
    return api.get<TGetLessonsResponse>(LESSON_ENDPOINT.base, { params });
  },
  getById(id: string) {
    return api.get<TLesson>(LESSON_ENDPOINT.byId(id));
  },
};
