import { api } from '@/config/api/axios-client';
import {
  EXERCISE_ATTEMPT_ENDPOINT,
  TEST_ATTEMPT_ENDPOINT,
} from '@/config/api/end-point';
import type {
  TExerciseAttempt,
  TExerciseAttemptResult,
  TGetExerciseAttemptsParams,
  TGetExerciseAttemptsResponse,
  TGetTestAttemptsParams,
  TGetTestAttemptsResponse,
  TExercisePlay,
  TStartExercisePayload,
  TStartTestPayload,
  TSubmitExercisePayload,
  TSubmitTestPayload,
  TTestAttemptResult,
  TTestPlay,
} from '@/types/features/attempts.type';

export const ExerciseAttemptService = {
  start(payload: TStartExercisePayload) {
    return api.post<TExercisePlay, TStartExercisePayload>(
      EXERCISE_ATTEMPT_ENDPOINT.start,
      payload,
    );
  },
  submit(id: string, payload: TSubmitExercisePayload) {
    return api.post<TExerciseAttemptResult, TSubmitExercisePayload>(
      EXERCISE_ATTEMPT_ENDPOINT.submit(id),
      payload,
    );
  },
  getList(params?: TGetExerciseAttemptsParams) {
    return api.get<TGetExerciseAttemptsResponse>(
      EXERCISE_ATTEMPT_ENDPOINT.base,
      { params },
    );
  },
  getById(id: string) {
    return api.get<TExerciseAttemptResult>(
      EXERCISE_ATTEMPT_ENDPOINT.byId(id),
    );
  },
};

export const TestAttemptService = {
  start(payload: TStartTestPayload) {
    return api.post<TTestPlay, TStartTestPayload>(
      TEST_ATTEMPT_ENDPOINT.start,
      payload,
    );
  },
  submit(id: string, payload: TSubmitTestPayload) {
    return api.post<TTestAttemptResult, TSubmitTestPayload>(
      TEST_ATTEMPT_ENDPOINT.submit(id),
      payload,
    );
  },
  getList(params?: TGetTestAttemptsParams) {
    return api.get<TGetTestAttemptsResponse>(TEST_ATTEMPT_ENDPOINT.base, {
      params,
    });
  },
  getById(id: string) {
    return api.get<TTestAttemptResult>(TEST_ATTEMPT_ENDPOINT.byId(id));
  },
};
