import { api } from '@/config/api/axios-client';
import {
  AUDIO_SUBMISSION_ENDPOINT,
  WRITING_SUBMISSION_ENDPOINT,
  GRADING_SESSION_ENDPOINT,
} from '@/config/api/end-point';
import type {
  TAudioSubmission,
  TCreateAudioSubmissionPayload,
  TCreateWritingSubmissionPayload,
  TGetAudioSubmissionsParams,
  TGetAudioSubmissionsResponse,
  TGetWritingSubmissionsParams,
  TGetWritingSubmissionsResponse,
  TGradingSession,
  TWritingSubmission,
} from '@/types/features/submission.type';

export const AudioSubmissionService = {
  create(payload: TCreateAudioSubmissionPayload) {
    return api.post<TAudioSubmission, TCreateAudioSubmissionPayload>(
      AUDIO_SUBMISSION_ENDPOINT.base,
      payload,
    );
  },
  getMine(params?: TGetAudioSubmissionsParams) {
    return api.get<TGetAudioSubmissionsResponse>(
      AUDIO_SUBMISSION_ENDPOINT.mine,
      { params },
    );
  },
  getById(id: string) {
    return api.get<TAudioSubmission>(AUDIO_SUBMISSION_ENDPOINT.byId(id));
  },
};

export const WritingSubmissionService = {
  create(payload: TCreateWritingSubmissionPayload) {
    return api.post<TWritingSubmission, TCreateWritingSubmissionPayload>(
      WRITING_SUBMISSION_ENDPOINT.base,
      payload,
    );
  },
  getMine(params?: TGetWritingSubmissionsParams) {
    return api.get<TGetWritingSubmissionsResponse>(
      WRITING_SUBMISSION_ENDPOINT.mine,
      { params },
    );
  },
  getById(id: string) {
    return api.get<TWritingSubmission>(WRITING_SUBMISSION_ENDPOINT.byId(id));
  },
};

export const GradingSessionService = {
  getById(id: string) {
    return api.get<TGradingSession>(GRADING_SESSION_ENDPOINT.byId(id));
  },
};
