import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(60),
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export const bookSchema = z.object({
  title: z.string().min(1, "Title is required").max(200),
  author: z.string().min(1, "Author is required").max(120),
  tags: z.string().optional().default(""),
  status: z.enum(["want_to_read", "reading", "completed"]),
  notes: z.string().max(2000).optional().default(""),
  rating: z.coerce.number().min(0).max(5).optional().default(0),
  coverColor: z.string().optional().default("#6366f1"),
});

export type RegisterFormData = z.infer<typeof registerSchema>;
export type LoginFormData = z.infer<typeof loginSchema>;
export type BookFormData = z.infer<typeof bookSchema>;
