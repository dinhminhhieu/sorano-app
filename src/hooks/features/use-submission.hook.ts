import { useMutation, useQuery } from '@tanstack/react-query';
import {
  AudioSubmissionService,
  WritingSubmissionService,
  GradingSessionService,
} from '@/services/submission.service';
import {
  AUDIO_SUBMISSION_QUERY_KEYS,
  WRITING_SUBMISSION_QUERY_KEYS,
  GRADING_SESSION_QUERY_KEYS,
} from '@/constants/keys/query-key';
import type {
  TCreateAudioSubmissionPayload,
  TCreateWritingSubmissionPayload,
  TGetAudioSubmissionsParams,
  TGetWritingSubmissionsParams,
} from '@/types/features/submission.type';

/* ── Audio Submission (Speaking) ─────────────────── */
export const useCreateAudioSubmission = () =>
  useMutation({
    mutationFn: (payload: TCreateAudioSubmissionPayload) =>
      AudioSubmissionService.create(payload),
  });

export const useGetMyAudioSubmissions = (
  params?: TGetAudioSubmissionsParams,
) =>
  useQuery({
    queryKey: [AUDIO_SUBMISSION_QUERY_KEYS.getMine, params],
    queryFn: () => AudioSubmissionService.getMine(params),
  });

export const useGetAudioSubmissionById = (id: string) =>
  useQuery({
    queryKey: [AUDIO_SUBMISSION_QUERY_KEYS.byId, id],
    queryFn: () => AudioSubmissionService.getById(id),
    enabled: Boolean(id),
  });

/* ── Writing Submission ───────────────────────────── */
export const useCreateWritingSubmission = () =>
  useMutation({
    mutationFn: (payload: TCreateWritingSubmissionPayload) =>
      WritingSubmissionService.create(payload),
  });

export const useGetMyWritingSubmissions = (
  params?: TGetWritingSubmissionsParams,
) =>
  useQuery({
    queryKey: [WRITING_SUBMISSION_QUERY_KEYS.getMine, params],
    queryFn: () => WritingSubmissionService.getMine(params),
  });

export const useGetWritingSubmissionById = (id: string) =>
  useQuery({
    queryKey: [WRITING_SUBMISSION_QUERY_KEYS.byId, id],
    queryFn: () => WritingSubmissionService.getById(id),
    enabled: Boolean(id),
  });

/* ── Grading Session ─────────────────────────────── */
export const useGetGradingSessionById = (id: string) =>
  useQuery({
    queryKey: [GRADING_SESSION_QUERY_KEYS.byId, id],
    queryFn: () => GradingSessionService.getById(id),
    enabled: Boolean(id),
  });
