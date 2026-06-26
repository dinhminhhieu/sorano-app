import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  EnrollmentService,
  LessonProgressService,
  GrammarProgressService,
} from '@/services/progress.service';
import {
  ENROLLMENT_QUERY_KEYS,
  LESSON_PROGRESS_QUERY_KEYS,
  GRAMMAR_PROGRESS_QUERY_KEYS,
} from '@/constants/keys/query-key';
import type {
  TCompleteGrammarPayload,
  TCompleteLessonPayload,
  TEnrollPayload,
  TGetEnrollmentsParams,
  TGetGrammarProgressParams,
  TGetLessonProgressParams,
  TUpdateLessonProgressPayload,
} from '@/types/features/progress.type';

/* ── Enrollment ──────────────────────────────────── */
export const useEnroll = () =>
  useMutation({
    mutationFn: (payload: TEnrollPayload) => EnrollmentService.enroll(payload),
  });

export const useGetEnrollments = (params?: TGetEnrollmentsParams) =>
  useQuery({
    queryKey: [ENROLLMENT_QUERY_KEYS.getList, params],
    queryFn: () => EnrollmentService.getList(params),
  });

export const useGetEnrollmentByCourse = (courseId: string) =>
  useQuery({
    queryKey: [ENROLLMENT_QUERY_KEYS.byCourse, courseId],
    queryFn: () => EnrollmentService.getByCourse(courseId),
    enabled: Boolean(courseId),
  });

export const useUnenroll = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (courseId: string) => EnrollmentService.unenroll(courseId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [ENROLLMENT_QUERY_KEYS.getList] });
    },
  });
};

/* ── Lesson Progress ──────────────────────────────── */
export const useGetLessonProgress = (params?: TGetLessonProgressParams) =>
  useQuery({
    queryKey: [LESSON_PROGRESS_QUERY_KEYS.getList, params],
    queryFn: () => LessonProgressService.getList(params),
  });

export const useGetLessonProgressByLesson = (lessonId: string) =>
  useQuery({
    queryKey: [LESSON_PROGRESS_QUERY_KEYS.byLesson, lessonId],
    queryFn: () => LessonProgressService.getByLesson(lessonId),
    enabled: Boolean(lessonId),
  });

export const useStartLesson = () =>
  useMutation({
    mutationFn: (lessonId: string) => LessonProgressService.start(lessonId),
  });

export const useUpdateLessonProgress = () =>
  useMutation({
    mutationFn: ({
      lessonId,
      payload,
    }: {
      lessonId: string;
      payload: TUpdateLessonProgressPayload;
    }) => LessonProgressService.update(lessonId, payload),
  });

export const useCompleteLesson = () =>
  useMutation({
    mutationFn: ({
      lessonId,
      payload,
    }: {
      lessonId: string;
      payload: TCompleteLessonPayload;
    }) => LessonProgressService.complete(lessonId, payload),
  });

/* ── Grammar Progress ────────────────────────────── */
export const useGetGrammarProgress = (params?: TGetGrammarProgressParams) =>
  useQuery({
    queryKey: [GRAMMAR_PROGRESS_QUERY_KEYS.getList, params],
    queryFn: () => GrammarProgressService.getList(params),
  });

export const useGetGrammarProgressByLesson = (lessonId: string) =>
  useQuery({
    queryKey: [GRAMMAR_PROGRESS_QUERY_KEYS.byLesson, lessonId],
    queryFn: () => GrammarProgressService.getByLesson(lessonId),
    enabled: Boolean(lessonId),
  });

export const useStartGrammar = () =>
  useMutation({
    mutationFn: (lessonId: string) =>
      GrammarProgressService.start(lessonId),
  });

export const useCompleteGrammar = () =>
  useMutation({
    mutationFn: ({
      lessonId,
      payload,
    }: {
      lessonId: string;
      payload: TCompleteGrammarPayload;
    }) => GrammarProgressService.complete(lessonId, payload),
  });
