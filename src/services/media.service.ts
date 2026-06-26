import { BASE_URL } from '@/config/env';
import axios from 'axios';
import { MEDIA_ENDPOINT } from '@/config/api/end-point';
import { tokenStorage } from '@/lib/storage';
import type { TMedia } from '@/types/features/media.type';

/**
 * Upload media tới backend (multipart/form-data).
 * Dùng axios instance riêng vì api wrapper không hỗ trợ FormData.
 */
export const MediaService = {
  async upload(
    file: { uri: string; name: string; type: string },
    options?: { type?: string; folder?: string },
  ): Promise<TMedia> {
    const token = await tokenStorage.getAccessToken();
    const formData = new FormData();
    // RN: FormData.append file dùng { uri, name, type }
    formData.append('file', file as unknown as Blob);
    if (options?.type) formData.append('type', options.type);
    if (options?.folder) formData.append('folder', options.folder);

    const { data } = await axios.post<{ data: TMedia }>(
      `${BASE_URL}/${MEDIA_ENDPOINT.upload}`,
      formData,
      {
        headers: {
          Authorization: token ? `Bearer ${token}` : undefined,
          'Content-Type': 'multipart/form-data',
          Accept: 'application/json',
        },
        timeout: 60_000,
      },
    );
    return data.data;
  },
};
