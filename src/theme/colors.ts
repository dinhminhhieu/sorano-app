export const colors = {
  primary: '#2563EB', // blue 600 — tin cậy, sạch (app edu/chuyên nghiệp)
  primaryDark: '#1D4ED8', // blue 700 — trạng thái pressed/nhấn
  primarySoft: '#EFF6FF', // blue 50 — tint phẳng cho badge/nền nhẹ (KHÔNG gradient)

  background: '#FFFFFF',
  surface: '#F8FAFC', // slate 50
  inputBg: '#FFFFFF',

  text: '#0F172A', // slate 900
  textSecondary: '#475569', // slate 600
  textMuted: '#64748B', // slate 500 — đạt WCAG AA trên nền trắng (4.76:1)
  placeholder: '#94A3B8', // slate 400 — chỉ cho placeholder/disabled

  border: '#E2E8F0', // slate 200
  borderStrong: '#CBD5E1', // slate 300

  danger: '#DC2626',
  dangerSoft: '#FEF2F2',
  success: '#16A34A',
  successSoft: '#F0FDF4',
  white: '#FFFFFF',
} as const;
