export * from './enums';

/** Ref rút gọn nhúng trong response của feature khác (Skill / LessonType / Topic). */
export type TRef = {
  id: string;
  name: string;
  slug: string;
};

/** Ref có thêm `value` (Difficulty). */
export type TDifficultyRef = TRef & {
  value: number;
};

/** Đếm số chưa đọc (notifications / announcements). */
export type TUnreadCount = {
  unread: number;
};

/** Pair message-only (DELETE / PATCH không trả data). */
export type TMessage = {
  message: string;
};
