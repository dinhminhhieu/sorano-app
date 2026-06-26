import { useQuery } from '@tanstack/react-query';
import {
  SkillService,
  LessonTypeService,
  TopicService,
  DifficultyService,
  LevelService,
} from '@/services/catalog-ref.service';
import {
  SKILL_QUERY_KEYS,
  LESSON_TYPE_QUERY_KEYS,
  TOPIC_QUERY_KEYS,
  DIFFICULTY_QUERY_KEYS,
  LEVEL_QUERY_KEYS,
} from '@/constants/keys/query-key';

export const useGetSkills = () =>
  useQuery({
    queryKey: [SKILL_QUERY_KEYS.getList],
    queryFn: () => SkillService.getList(),
    staleTime: 1000 * 60 * 30,
  });

export const useGetSkillBySlug = (slug: string) =>
  useQuery({
    queryKey: [SKILL_QUERY_KEYS.bySlug, slug],
    queryFn: () => SkillService.getBySlug(slug),
    enabled: Boolean(slug),
  });

export const useGetLessonTypes = () =>
  useQuery({
    queryKey: [LESSON_TYPE_QUERY_KEYS.getList],
    queryFn: () => LessonTypeService.getList(),
    staleTime: 1000 * 60 * 30,
  });

export const useGetTopics = () =>
  useQuery({
    queryKey: [TOPIC_QUERY_KEYS.getList],
    queryFn: () => TopicService.getList(),
    staleTime: 1000 * 60 * 30,
  });

export const useGetDifficulties = () =>
  useQuery({
    queryKey: [DIFFICULTY_QUERY_KEYS.getList],
    queryFn: () => DifficultyService.getList(),
    staleTime: 1000 * 60 * 30,
  });

export const useGetLevels = () =>
  useQuery({
    queryKey: [LEVEL_QUERY_KEYS.getList],
    queryFn: () => LevelService.getList(),
    staleTime: 1000 * 60 * 30,
  });
