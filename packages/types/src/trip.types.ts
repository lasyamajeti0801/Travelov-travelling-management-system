export enum TripStatus {
  PLANNING = 'PLANNING',
  ITINERARY_GENERATED = 'ITINERARY_GENERATED',
  BOOKED = 'BOOKED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  ARCHIVED = 'ARCHIVED'
}

export enum TripType {
  SOLO = 'SOLO',
  COUPLE = 'COUPLE',
  FAMILY = 'FAMILY',
  FRIENDS = 'FRIENDS',
  BUSINESS = 'BUSINESS',
  PILGRIMAGE = 'PILGRIMAGE',
  ADVENTURE = 'ADVENTURE'
}

export enum MemberTripRole {
  ORGANIZER = 'ORGANIZER',
  CO_ORGANIZER = 'CO_ORGANIZER',
  MEMBER = 'MEMBER',
  VIEWER = 'VIEWER'
}

export enum InvitationStatus {
  PENDING = 'PENDING',
  ACCEPTED = 'ACCEPTED',
  DECLINED = 'DECLINED',
  EXPIRED = 'EXPIRED',
  REVOKED = 'REVOKED'
}

export interface TripMember {
  id: string;
  tripId: string;
  userId: string;
  role: MemberTripRole;
  joinedAt: Date;
  invitedBy?: string;
  hasConfirmedAttendance: boolean;
  notes?: string;
  customPreferences?: Record<string, unknown>;
}

export interface TripInvitation {
  id: string;
  tripId: string;
  inviterId: string;
  inviteeEmail: string;
  inviteeUserId?: string;
  inviteCode: string;
  role: MemberTripRole;
  status: InvitationStatus;
  expiresAt: Date;
  createdAt: Date;
  respondedAt?: Date;
}

export interface Trip {
  id: string;
  title: string;
  description?: string;
  organizerId: string;
  originCity: string;
  destinationCity: string;
  destinationId?: string;
  startDate: Date;
  endDate: Date;
  durationDays: number;
  travelerCount: number;
  totalBudget: number;
  estimatedTotalCost: number;
  actualSpent: number;
  currency: string;
  tripType: TripType;
  status: TripStatus;
  coverImageUrl?: string;
  isPublic: boolean;
  shareToken?: string;
  tags: string[];
  metadata?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;
}

export interface CreateTripDto {
  title: string;
  description?: string;
  originCity: string;
  destinationCity: string;
  startDate: string;
  endDate: string;
  travelerCount: number;
  totalBudget: number;
  tripType: TripType;
  preferredTransport?: string[];
  hotelStarPreference?: number;
  interests?: string[];
  dietaryPreference?: string[];
}

export interface UpdateTripDto {
  title?: string;
  description?: string;
  startDate?: string;
  endDate?: string;
  travelerCount?: number;
  totalBudget?: number;
  status?: TripStatus;
  coverImageUrl?: string;
  tags?: string[];
}
