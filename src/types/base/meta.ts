/** Meta phân trang — khớp `PaginationMetaDto` của backend. */
export type TPaginationMeta = {
  pageIndex: number;
  pageLimit: number;
  totalResults: number;
  totalPage: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
};

/** Shape chuẩn của list endpoint phân trang: { items, meta }. */
export type TPaginated<T> = {
  items: T[];
  meta: TPaginationMeta;
};
