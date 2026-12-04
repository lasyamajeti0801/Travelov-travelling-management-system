import { TripType, TripStatus } from '@travelov/types';

export class TripEntity {
  id!: string;
  title!: string;
  description?: string;
  organizerId!: string;
  originCity!: string;
  destinationCity!: string;
  destinationId?: string;
  startDate!: Date;
  endDate!: Date;
  durationDays!: number;
  travelerCount = 1;
  totalBudget!: number;
  estimatedTotalCost = 0;
  actualSpent = 0;
  currency = 'INR';
  tripType: TripType = TripType.FRIENDS;
  status: TripStatus = TripStatus.PLANNING;
  coverImageUrl?: string;
  isPublic = false;
  shareToken?: string;
  tags: string[] = [];
  metadata?: Record<string, unknown>;
  createdAt: Date = new Date();
  updatedAt: Date = new Date();
  deletedAt?: Date;

  constructor(partial?: Partial<TripEntity>) {
    if (partial) {
      Object.assign(this, partial);
    }
  }

  get remainingBudget(): number {
    return Math.max(0, this.totalBudget - this.actualSpent);
  }

  get budgetUtilizationPercentage(): number {
    if (this.totalBudget === 0) return 0;
    return Math.min(100, Math.round((this.actualSpent / this.totalBudget) * 100));
  }
}
