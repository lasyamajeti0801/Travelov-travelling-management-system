import { z } from './schema';
import { UserRole } from '@travelov/types';

export const RegisterUserSchema = z.object({
  email: z.string().email('Valid email address is required'),
  password: z.string().min(8, 'Password must be at least 8 characters long'),
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(1, 'Last name is required'),
  phoneNumber: z.string().min(10, 'Valid 10-digit phone number is required').optional()
});

export const LoginUserSchema = z.object({
  email: z.string().email('Valid email is required'),
  password: z.string().min(1, 'Password is required')
});

export const RefreshTokenSchema = z.object({
  refreshToken: z.string().min(10, 'Valid refresh token is required')
});

export const PasswordResetRequestSchema = z.object({
  email: z.string().email('Valid registered email is required')
});

export const PasswordResetSubmitSchema = z.object({
  resetToken: z.string().min(10, 'Reset token is required'),
  newPassword: z.string().min(8, 'Password must be at least 8 characters')
});

export const AssignRoleSchema = z.object({
  userId: z.string().min(1, 'User ID is required'),
  role: z.enum(Object.values(UserRole))
});
