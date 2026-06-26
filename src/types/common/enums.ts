/**
 * Enum string unions — mirror Prisma enums ở backend (chỉ giữ giá trị).
 * Dùng string union thay vì Prisma client để RN bundle không kéo @prisma/client.
 */

export type TPartOfSpeech =
  | 'noun'
  | 'verb'
  | 'adjective'
  | 'adverb'
  | 'pronoun'
  | 'preposition'
  | 'conjunction'
  | 'interjection'
  | 'determiner'
  | 'article'
  | 'numeral'
  | 'phrasal_verb'
  | 'idiom'
  | 'phrase';

export type TQuestionType =
  | 'MULTIPLE_CHOICE'
  | 'MULTIPLE_SELECT'
  | 'FILL_BLANK'
  | 'TRUE_FALSE'
  | 'MATCHING'
  | 'ORDERING'
  | 'WORD_ARRANGEMENT'
  | 'SHORT_ANSWER'
  | 'ESSAY'
  | 'LISTENING_CHOICE'
  | 'LISTENING_FILL'
  | 'SPEAKING_REPEAT'
  | 'SPEAKING_FREE'
  | 'IMAGE_CHOICE'
  | 'DRAG_DROP'
  | 'PRONUNCIATION';

export type TProgressStatus =
  | 'NOT_STARTED'
  | 'IN_PROGRESS'
  | 'COMPLETED'
  | 'PASSED'
  | 'FAILED';

export type TTestType =
  | 'PLACEMENT'
  | 'TOEIC'
  | 'IELTS'
  | 'TOEFL'
  | 'CAMBRIDGE'
  | 'CUSTOM'
  | 'PRACTICE'
  | 'MOCK';

export type TAttemptStatus =
  | 'IN_PROGRESS'
  | 'SUBMITTED'
  | 'GRADED'
  | 'EXPIRED'
  | 'ABANDONED';

export type TNotificationType =
  | 'SYSTEM'
  | 'REMINDER'
  | 'ACHIEVEMENT'
  | 'STREAK'
  | 'COURSE'
  | 'COMMENT'
  | 'PROMOTION'
  | 'ANNOUNCEMENT'
  | 'AI_FEEDBACK';

export type TDevicePlatform = 'IOS' | 'ANDROID' | 'WEB';

export type TMediaType = 'IMAGE' | 'AUDIO' | 'VIDEO' | 'DOCUMENT' | 'SUBTITLE';

export type TAccentType = 'US' | 'UK' | 'AU' | 'CA' | 'IN' | 'MIX';

export type TScoringMode = 'AUTO_CONVERSION' | 'RUBRIC_BASED';

export type TGraderType = 'AI' | 'HUMAN';

export type TSettingDataType =
  | 'STRING'
  | 'NUMBER'
  | 'BOOLEAN'
  | 'COLOR'
  | 'IMAGE'
  | 'JSON';

export type TRole = 'USER' | 'ADMIN';
