export interface PollOption {
  id: string;
  pollId: string;
  text: string;
  referenceId?: string; // Foreign key to place, hotel, restaurant, activity
  referenceType?: 'PLACE' | 'HOTEL' | 'RESTAURANT' | 'ACTIVITY' | 'DATE' | 'CUSTOM';
  voteCount: number;
}

export interface PollVote {
  id: string;
  pollId: string;
  optionId: string;
  userId: string;
  votedAt: Date;
}

export interface GroupPoll {
  id: string;
  tripId: string;
  creatorUserId: string;
  title: string;
  description?: string;
  options: PollOption[];
  isMultiChoice: boolean;
  isAnonymous: boolean;
  expiresAt?: Date;
  isClosed: boolean;
  winningOptionId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface ChatMessage {
  id: string;
  tripId: string;
  senderUserId: string;
  senderDisplayName: string;
  senderAvatarUrl?: string;
  content: string;
  messageType: 'TEXT' | 'IMAGE' | 'ITINERARY_SUGGESTION' | 'POLL_SHARE' | 'SYSTEM_EVENT';
  metadata?: Record<string, unknown>;
  createdAt: Date;
}
