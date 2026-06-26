import { useMutation, useQuery } from '@tanstack/react-query';
import { ExerciseAttemptService, TestAttemptService } from '@/services/attempts.service';
import { EXERCISE_ATTEMPT_QUERY_KEYS, TEST_ATTEMPT_QUERY_KEYS } from '@/constants/keys/query-key';
import type {
  TGetExerciseAttemptsParams,
  TGetTestAttemptsParams,
  TStartExercisePayload,
  TStartTestPayload,
  TSubmitExercisePayload,
  TSubmitTestPayload,
} from '@/types/features/attempts.type';

/* ── Exercise Attempts ────────────────────────────── */
export const useStartExercise = () =>
  useMutation({
    mutationFn: (payload: TStartExercisePayload) =>
      ExerciseAttemptService.start(payload),
  });

export const useSubmitExercise = () =>
  useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: TSubmitExercisePayload;
    }) => ExerciseAttemptService.submit(id, payload),
  });

export const useGetExerciseAttempts = (params?: TGetExerciseAttemptsParams) =>
  useQuery({
    queryKey: [EXERCISE_ATTEMPT_QUERY_KEYS.getList, params],
    queryFn: () => ExerciseAttemptService.getList(params),
  });

export const useGetExerciseAttemptById = (id: string) =>
  useQuery({
    queryKey: [EXERCISE_ATTEMPT_QUERY_KEYS.byId, id],
    queryFn: () => ExerciseAttemptService.getById(id),
    enabled: Boolean(id),
  });

/* ── Test Attempts ────────────────────────────────── */
export const useStartTest = () =>
  useMutation({
    mutationFn: (payload: TStartTestPayload) =>
      TestAttemptService.start(payload),
  });

export const useSubmitTest = () =>
  useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: TSubmitTestPayload;
    }) => TestAttemptService.submit(id, payload),
  });

export const useGetTestAttempts = (params?: TGetTestAttemptsParams) =>
  useQuery({
    queryKey: [TEST_ATTEMPT_QUERY_KEYS.getList, params],
    queryFn: () => TestAttemptService.getList(params),
  });

export const useGetTestAttemptById = (id: string) =>
  useQuery({
    queryKey: [TEST_ATTEMPT_QUERY_KEYS.byId, id],
    queryFn: () => TestAttemptService.getById(id),
    enabled: Boolean(id),
  });
