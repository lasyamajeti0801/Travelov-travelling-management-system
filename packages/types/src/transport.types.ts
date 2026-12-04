export enum TransportMode {
  FLIGHT = 'FLIGHT',
  TRAIN = 'TRAIN',
  BUS = 'BUS',
  CAB = 'CAB',
  RENTAL_CAR = 'RENTAL_CAR',
  AIRPORT_TRANSFER = 'AIRPORT_TRANSFER',
  LOCAL_AUTO = 'LOCAL_AUTO'
}

export enum TransportClass {
  ECONOMY = 'ECONOMY',
  PREMIUM_ECONOMY = 'PREMIUM_ECONOMY',
  BUSINESS = 'BUSINESS',
  FIRST = 'FIRST',
  TRAIN_1AC = '1A',
  TRAIN_2AC = '2A',
  TRAIN_3AC = '3A',
  TRAIN_SL = 'SL',
  TRAIN_CC = 'CC',
  BUS_SLEEPER = 'BUS_SLEEPER',
  BUS_SEATER = 'BUS_SEATER',
  BUS_VOLVO_MULTI_AXLE = 'BUS_VOLVO',
  CAB_SEDAN = 'SEDAN',
  CAB_SUV = 'SUV',
  CAB_HATCHBACK = 'HATCHBACK'
}

export interface TransportProvider {
  id: string;
  name: string;
  code: string;
  mode: TransportMode;
  logoUrl?: string;
  supportPhone?: string;
  isActive: boolean;
}

export interface TransitSchedule {
  id: string;
  providerId: string;
  providerName: string;
  serviceNumber: string; // e.g. "6E-542", "12723", "VRL-EXP"
  mode: TransportMode;
  originCity: string;
  originStationCode: string;
  originStationName: string;
  destinationCity: string;
  destinationStationCode: string;
  destinationStationName: string;
  departureTime: string; // HH:mm
  arrivalTime: string;   // HH:mm
  durationMinutes: number;
  operatingDays: number[]; // 0=Sun, 1=Mon, etc.
  travelClass: TransportClass;
  fareAmount: number;
  taxAmount: number;
  totalSeats: number;
  availableSeats: number;
  amenities: string[]; // e.g. "WiFi", "Meal Included", "Charging Port"
  cancellationRefundPercentage: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
