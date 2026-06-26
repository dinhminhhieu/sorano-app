import { useMutation, useQuery } from '@tanstack/react-query';
import { BannerService, AnnouncementService, FaqService } from '@/services/content-static.service';
import { BANNER_QUERY_KEYS, ANNOUNCEMENT_QUERY_KEYS, FAQ_QUERY_KEYS } from '@/constants/keys/query-key';
import type { TGetAnnouncementsParams, TGetBannersParams, TGetFaqsParams } from '@/types/features/content-static.type';

/* ── Banners ─────────────────────────────────────── */
export const useGetBanners = (params?: TGetBannersParams) =>
  useQuery({
    queryKey: [BANNER_QUERY_KEYS.getBanners, params],
    queryFn: () => BannerService.getList(params),
    staleTime: 1000 * 60 * 5,
  });

export const useTrackBannerView = () =>
  useMutation({ mutationFn: (id: string) => BannerService.trackView(id) });

export const useTrackBannerClick = () =>
  useMutation({ mutationFn: (id: string) => BannerService.trackClick(id) });

/* ── Announcements ───────────────────────────────── */
export const useGetAnnouncements = (params?: TGetAnnouncementsParams) =>
  useQuery({
    queryKey: [ANNOUNCEMENT_QUERY_KEYS.getList, params],
    queryFn: () => AnnouncementService.getList(params),
  });

export const useGetAnnouncementUnreadCount = () =>
  useQuery({
    queryKey: [ANNOUNCEMENT_QUERY_KEYS.unreadCount],
    queryFn: () => AnnouncementService.unreadCount(),
    refetchInterval: 30_000,
  });

export const useGetAnnouncementById = (id: string) =>
  useQuery({
    queryKey: [ANNOUNCEMENT_QUERY_KEYS.byId, id],
    queryFn: () => AnnouncementService.getById(id),
    enabled: Boolean(id),
  });

export const useMarkAnnouncementRead = () =>
  useMutation({
    mutationFn: (id: string) => AnnouncementService.markRead(id),
  });

/* ── FAQs ────────────────────────────────────────── */
export const useGetFaqs = (params?: TGetFaqsParams) =>
  useQuery({
    queryKey: [FAQ_QUERY_KEYS.getFaqs, params],
    queryFn: () => FaqService.getList(params),
    staleTime: 1000 * 60 * 10,
  });

export const useTrackFaqView = () =>
  useMutation({ mutationFn: (id: string) => FaqService.trackView(id) });
