import { z } from 'zod';

/**
 * Common validation schemas
 * Add more as needed, extend with .refine() for custom rules
 */
export const schemas = {
  email: z.string().email('Invalid email address'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  optionalEmail: z.string().email('Invalid email').optional().or(z.literal('')),
  name: z.string().min(2, 'Name must be at least 2 characters'),
};

/**
 * Example: compose schemas for forms
 */
export const loginSchema = z.object({
  email: schemas.email,
  password: z.string().min(1, 'Password is required'),
});

export const registerSchema = z
  .object({
    email: schemas.email,
    password: schemas.password,
    confirmPassword: z.string(),
    name: schemas.name,
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export type LoginFormData = z.infer<typeof loginSchema>
export type RegisterFormData = z.infer<typeof registerSchema>
