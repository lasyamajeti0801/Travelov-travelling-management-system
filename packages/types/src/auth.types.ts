export enum UserRole {
  TRAVELER = 'TRAVELER',
  GROUP_ADMIN = 'GROUP_ADMIN',
  PARTNER = 'PARTNER',
  HOTEL_MANAGER = 'HOTEL_MANAGER',
  RESTAURANT_MANAGER = 'RESTAURANT_MANAGER',
  TRANSPORT_PROVIDER = 'TRANSPORT_PROVIDER',
  ADMIN = 'ADMIN',
  SUPER_ADMIN = 'SUPER_ADMIN'
}

export enum AccountStatus {
  ACTIVE = 'ACTIVE',
  PENDING_VERIFICATION = 'PENDING_VERIFICATION',
  SUSPENDED = 'SUSPENDED',
  LOCKED = 'LOCKED',
  DEACTIVATED = 'DEACTIVATED'
}

export interface UserPermission {
  id: string;
  name: string;
  code: string;
  module: string;
  description: string;
  createdAt: Date;
}

export interface RoleDefinition {
  id: string;
  name: UserRole;
  description: string;
  permissions: UserPermission[];
  isSystemRole: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface User {
  id: string;
  email: string;
  phoneNumber?: string;
  passwordHash: string;
  firstName: string;
  lastName: string;
  displayName: string;
  avatarUrl?: string;
  roles: UserRole[];
  status: AccountStatus;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  failedLoginAttempts: number;
  lockedUntil?: Date;
  lastLoginAt?: Date;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

export interface UserProfile {
  id: string;
  userId: string;
  bio?: string;
  dateOfBirth?: Date;
  nationality?: string;
  passportNumber?: string;
  city?: string;
  state?: string;
  country: string;
  preferredCurrency: string;
  preferredLanguage: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  emergencyContactRelation?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface UserTravelPreferences {
  id: string;
  userId: string;
  travelStyle: 'BUDGET' | 'STANDARD' | 'LUXURY' | 'BACKPACKER' | 'FAMILY' | 'ADVENTURE' | 'RELAXED';
  dietaryRestrictions: ('VEGETARIAN' | 'VEGAN' | 'HALAL' | 'JAIN' | 'GLUTEN_FREE' | 'NO_RESTRICTIONS')[];
  cuisinePreferences: string[];
  preferredTransportModes: ('FLIGHT' | 'TRAIN' | 'BUS' | 'CAB' | 'RENTAL_CAR')[];
  hotelPreferenceStars: number;
  activityInterests: string[];
  accessibilityRequirements?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface UserSession {
  id: string;
  userId: string;
  tokenHash: string;
  refreshTokenHash: string;
  ipAddress: string;
  userAgent: string;
  isValid: boolean;
  expiresAt: Date;
  createdAt: Date;
  lastActivityAt: Date;
}

export interface LoginHistoryRecord {
  id: string;
  userId: string;
  ipAddress: string;
  userAgent: string;
  isSuccessful: boolean;
  failureReason?: string;
  location?: string;
  createdAt: Date;
}

export interface JwtTokenPayload {
  sub: string;
  email: string;
  roles: UserRole[];
  sessionId: string;
  iat?: number;
  exp?: number;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  tokenType: 'Bearer';
}

export interface AuthResponse {
  user: Omit<User, 'passwordHash'>;
  profile?: UserProfile;
  tokens: AuthTokens;
}
