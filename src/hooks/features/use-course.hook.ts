import { useQuery } from '@tanstack/react-query';
import { CourseService, UnitService, LessonService } from '@/services/course.service';
import { COURSE_QUERY_KEYS, UNIT_QUERY_KEYS, LESSON_QUERY_KEYS } from '@/constants/keys/query-key';
import type { TGetCoursesParams, TGetLessonsParams, TGetUnitsParams } from '@/types/features/course.type';

export const useGetCourses = (params?: TGetCoursesParams) =>
  useQuery({
    queryKey: [COURSE_QUERY_KEYS.getList, params],
    queryFn: () => CourseService.getList(params),
  });

export const useGetCourseBySlug = (slug: string) =>
  useQuery({
    queryKey: [COURSE_QUERY_KEYS.bySlug, slug],
    queryFn: () => CourseService.getBySlug(slug),
    enabled: Boolean(slug),
  });

export const useGetCourseById = (id: string) =>
  useQuery({
    queryKey: [COURSE_QUERY_KEYS.byId, id],
    queryFn: () => CourseService.getById(id),
    enabled: Boolean(id),
  });

export const useGetUnits = (params?: TGetUnitsParams) =>
  useQuery({
    queryKey: [UNIT_QUERY_KEYS.getList, params],
    queryFn: () => UnitService.getList(params),
    enabled: Boolean(params?.courseId),
  });

export const useGetLessons = (params?: TGetLessonsParams) =>
  useQuery({
    queryKey: [LESSON_QUERY_KEYS.getList, params],
    queryFn: () => LessonService.getList(params),
    enabled: Boolean(params?.unitId),
  });

export const useGetLessonById = (id: string) =>
  useQuery({
    queryKey: [LESSON_QUERY_KEYS.byId, id],
    queryFn: () => LessonService.getById(id),
    enabled: Boolean(id),
  });
