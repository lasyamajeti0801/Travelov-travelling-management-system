export interface PlatformOverviewMetrics {
  totalRegisteredUsers: number;
  activeUsersLast30Days: number;
  totalTripsCreated: number;
  totalTripsCompleted: number;
  totalBookingsProcessed: number;
  simulatedRevenueTotal: number;
  averageTripBudget: number;
  averageTripDurationDays: number;
  cancellationRatePercentage: number;
  bookingConversionRatePercentage: number;
}

export interface DestinationPopularityMetric {
  destinationId: string;
  destinationName: string;
  tripCount: number;
  bookingVolume: number;
  averageRating: number;
  trendPercentage: number;
}

export interface MonthlyRevenueMetric {
  yearMonth: string; // "2026-01"
  hotelRevenue: number;
  transportRevenue: number;
  activityRevenue: number;
  diningRevenue: number;
  totalRevenue: number;
}

export interface AuditLogRecord {
  id: string;
  actorUserId: string;
  actorEmail: string;
  actorRole: string;
  action: string;
  module: string;
  targetId?: string;
  ipAddress: string;
  userAgent: string;
  previousState?: Record<string, unknown>;
  newState?: Record<string, unknown>;
  createdAt: Date;
}
