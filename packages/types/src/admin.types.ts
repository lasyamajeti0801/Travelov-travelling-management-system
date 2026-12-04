import { UserRole } from './auth.types';

export interface SystemConfigParameter {
  key: string;
  value: string;
  category: 'GENERAL' | 'ALGORITHMS' | 'BOOKING' | 'PAYMENT_SIMULATION' | 'SECURITY';
  description: string;
  isEditable: boolean;
  updatedAt: Date;
  updatedBy: string;
}

export interface ModerationQueueItem {
  id: string;
  contentType: 'REVIEW' | 'HOTEL_LISTING' | 'RESTAURANT_LISTING' | 'USER_REPORT';
  targetId: string;
  submittedByUserId: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  flagReason?: string;
  contentSnapshot: Record<string, unknown>;
  createdAt: Date;
}

export interface PartnerRegistrationApplication {
  id: string;
  companyName: string;
  contactPersonName: string;
  email: string;
  phone: string;
  partnerType: 'HOTEL_CHAIN' | 'BOUTIQUE_STAY' | 'RESTAURANT' | 'ACTIVITY_OPERATOR' | 'TRANSPORT_OPERATOR';
  businessRegistrationNumber: string;
  taxIdentificationNumber: string;
  city: string;
  state: string;
  status: 'SUBMITTED' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED';
  reviewNotes?: string;
  assignedRole: UserRole;
  createdAt: Date;
  reviewedAt?: Date;
}
