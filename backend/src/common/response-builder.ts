import { UserRole } from '@travelov/types';

export interface AuthenticatedUser {
  userId: string;
  email: string;
  roles: UserRole[];
  sessionId: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: {
    message: string;
    code: string;
    details?: unknown;
  };
  metadata?: {
    page?: number;
    limit?: number;
    total?: number;
  };
  timestamp: string;
}

export class ResponseBuilder {
  static success<T>(data: T, metadata?: ApiResponse<T>['metadata']): ApiResponse<T> {
    return {
      success: true,
      data,
      ...(metadata && { metadata }),
      timestamp: new Date().toISOString()
    };
  }

  static error(message: string, code = 'ERROR', details?: unknown): ApiResponse {
    return {
      success: false,
      error: {
        message,
        code,
        ...(details !== undefined ? { details } : {})
      },
      timestamp: new Date().toISOString()
    };
  }
}
