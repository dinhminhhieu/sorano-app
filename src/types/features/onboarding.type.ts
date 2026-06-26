/** Khớp `OnboardingSlideDto` của backend (GET /onboarding — chỉ slide active). */
export type TOnboardingSlide = {
  id: string;
  title: string;
  description: string | null;
  imageUrl: string;
  order: number;
  isActive: boolean;
};

/** Endpoint client trả mảng (không phân trang), đã sắp theo `order`. */
export type TGetOnboardingResponse = TOnboardingSlide[];
