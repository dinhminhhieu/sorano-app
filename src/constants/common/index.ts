/** Giá trị mặc định dùng chung — tránh hardcode chuỗi/obj rỗng rải rác. */
export const EMPTY = {
  str: '',
  obj: {},
  arr: [] as const,
} as const;
