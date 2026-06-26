import { api } from '@/config/api/axios-client';
import {
  BANNER_ENDPOINT,
  ANNOUNCEMENT_ENDPOINT,
  FAQ_ENDPOINT,
} from '@/config/api/end-point';
import type {
  TAnnouncementClient,
  TBanner,
  TBannerCounter,
  TFaq,
  TFaqCounter,
  TGetAnnouncementsParams,
  TGetAnnouncementsResponse,
  TGetBannersParams,
  TGetFaqsParams,
  TUnreadCount,
} from '@/types/features/content-static.type';
import type { TPaginated } from '@/types/base';

export const BannerService = {
  getList(params?: TGetBannersParams) {
    return api.get<TBanner[]>(BANNER_ENDPOINT.base, { params });
  },
  trackView(id: string) {
    return api.post<TBannerCounter>(BANNER_ENDPOINT.view(id));
  },
  trackClick(id: string) {
    return api.post<TBannerCounter>(BANNER_ENDPOINT.click(id));
  },
};

export const AnnouncementService = {
  getList(params?: TGetAnnouncementsParams) {
    return api.get<TGetAnnouncementsResponse>(ANNOUNCEMENT_ENDPOINT.base, {
      params,
    });
  },
  unreadCount() {
    return api.get<TUnreadCount>(ANNOUNCEMENT_ENDPOINT.unreadCount);
  },
  getById(id: string) {
    return api.get<TAnnouncementClient>(ANNOUNCEMENT_ENDPOINT.byId(id));
  },
  markRead(id: string) {
    return api.patch<TUnreadCount>(ANNOUNCEMENT_ENDPOINT.read(id));
  },
};

export const FaqService = {
  getList(params?: TGetFaqsParams) {
    return api.get<TFaq[]>(FAQ_ENDPOINT.base, { params });
  },
  trackView(id: string) {
    return api.post<TFaqCounter>(FAQ_ENDPOINT.view(id));
  },
};
