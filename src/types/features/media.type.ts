import type { TMediaType } from '@/types/common';

export type TMedia = {
  id: string;
  url: string;
  thumbnailUrl: string | null;
  type: TMediaType;
  filename: string | null;
  mimeType: string | null;
  size: number | null;
  width: number | null;
  height: number | null;
  duration: number | null;
  storage: string | null;
  bucket: string | null;
  path: string | null;
  uploadedById: string | null;
  createdAt: string;
};

export type TUploadMediaPayload = {
  /** URI local (file:// / content://) — đi vào FormData field `file`. */
  file: {
    uri: string;
    name: string;
    type: string;
  };
  type?: TMediaType;
  folder?: string;
};
