import { z } from 'zod';

// Regex email tự định nghĩa để ổn định giữa các version zod (không phụ thuộc z.email()).
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'Vui lòng nhập email')
    .regex(EMAIL_RE, 'Email không hợp lệ'),
  password: z.string().min(1, 'Vui lòng nhập mật khẩu'),
});
export type LoginForm = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
  displayName: z
    .string()
    .min(1, 'Vui lòng nhập tên hiển thị')
    .max(50, 'Tên hiển thị tối đa 50 ký tự'),
  email: z
    .string()
    .min(1, 'Vui lòng nhập email')
    .regex(EMAIL_RE, 'Email không hợp lệ'),
  password: z
    .string()
    .min(8, 'Mật khẩu tối thiểu 8 ký tự')
    .max(72, 'Mật khẩu tối đa 72 ký tự')
    .regex(/[A-Z]/, 'Cần ít nhất 1 chữ hoa')
    .regex(/[0-9]/, 'Cần ít nhất 1 chữ số'),
});
export type RegisterForm = z.infer<typeof registerSchema>;
