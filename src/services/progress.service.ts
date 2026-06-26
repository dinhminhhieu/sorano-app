import { api } from '@/config/api/axios-client';
import {
  ENROLLMENT_ENDPOINT,
  LESSON_PROGRESS_ENDPOINT,
  GRAMMAR_PROGRESS_ENDPOINT,
} from '@/config/api/end-point';
import type {
  TCompleteGrammarPayload,
  TCompleteLessonPayload,
  TEnrollment,
  TEnrollPayload,
  TGetEnrollmentsParams,
  TGetEnrollmentsResponse,
  TGetGrammarProgressParams,
  TGetGrammarProgressResponse,
  TGetLessonProgressParams,
  TGetLessonProgressResponse,
  TGrammarProgress,
  TLessonProgress,
  TUpdateLessonProgressPayload,
} from '@/types/features/progress.type';
import type { TMessage } from '@/types/common';

export const EnrollmentService = {
  enroll(payload: TEnrollPayload) {
    return api.post<TEnrollment, TEnrollPayload>(ENROLLMENT_ENDPOINT.base, payload);
  },
  getList(params?: TGetEnrollmentsParams) {
    return api.get<TGetEnrollmentsResponse>(ENROLLMENT_ENDPOINT.base, { params });
  },
  getByCourse(courseId: string) {
    return api.get<TEnrollment>(ENROLLMENT_ENDPOINT.byCourse(courseId));
  },
  unenroll(courseId: string) {
    return api.delete<TMessage>(ENROLLMENT_ENDPOINT.byCourse(courseId));
  },
};

export const LessonProgressService = {
  getList(params?: TGetLessonProgressParams) {
    return api.get<TGetLessonProgressResponse>(
      LESSON_PROGRESS_ENDPOINT.base,
      { params },
    );
  },
  getByLesson(lessonId: string) {
    return api.get<TLessonProgress>(LESSON_PROGRESS_ENDPOINT.byLesson(lessonId));
  },
  start(lessonId: string) {
    return api.post<TLessonProgress>(
      LESSON_PROGRESS_ENDPOINT.start(lessonId),
    );
  },
  update(lessonId: string, payload: TUpdateLessonProgressPayload) {
    return api.patch<TLessonProgress, TUpdateLessonProgressPayload>(
      LESSON_PROGRESS_ENDPOINT.byLesson(lessonId),
      payload,
    );
  },
  complete(lessonId: string, payload: TCompleteLessonPayload) {
    return api.post<TLessonProgress, TCompleteLessonPayload>(
      LESSON_PROGRESS_ENDPOINT.complete(lessonId),
      payload,
    );
  },
};

export const GrammarProgressService = {
  getList(params?: TGetGrammarProgressParams) {
    return api.get<TGetGrammarProgressResponse>(
      GRAMMAR_PROGRESS_ENDPOINT.base,
      { params },
    );
  },
  getByLesson(lessonId: string) {
    return api.get<TGrammarProgress>(
      GRAMMAR_PROGRESS_ENDPOINT.byLesson(lessonId),
    );
  },
  start(lessonId: string) {
    return api.post<TGrammarProgress>(
      GRAMMAR_PROGRESS_ENDPOINT.start(lessonId),
    );
  },
  complete(lessonId: string, payload: TCompleteGrammarPayload) {
    return api.post<TGrammarProgress, TCompleteGrammarPayload>(
      GRAMMAR_PROGRESS_ENDPOINT.complete(lessonId),
      payload,
    );
  },
};
