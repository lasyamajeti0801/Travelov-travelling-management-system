export enum ReviewTargetType {
  HOTEL = 'HOTEL',
  RESTAURANT = 'RESTAURANT',
  PLACE = 'PLACE',
  ACTIVITY = 'ACTIVITY',
  TRANSPORT = 'TRANSPORT'
}

export enum ModerationStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  FLAGGED = 'FLAGGED',
  REJECTED = 'REJECTED'
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  userAvatarUrl?: string;
  targetType: ReviewTargetType;
  targetId: string;
  ratingOverall: number; // 1-5
  ratingCleanliness?: number;
  ratingService?: number;
  ratingValueForMoney?: number;
  ratingLocation?: number;
  title: string;
  content: string;
  travelerType: 'SOLO' | 'COUPLE' | 'FAMILY' | 'FRIENDS' | 'BUSINESS';
  visitMonthYear: string; // e.g. "January 2026"
  photoUrls: string[];
  helpfulVotesCount: number;
  moderationStatus: ModerationStatus;
  moderationNotes?: string;
  createdAt: Date;
  updatedAt: Date;
}
