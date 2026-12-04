export interface MapCoordinate {
  latitude: number;
  longitude: number;
  altitudeMeters?: number;
}

export interface MapBoundingBox {
  minLatitude: number;
  maxLatitude: number;
  minLongitude: number;
  maxLongitude: number;
}

export interface MapNode {
  id: string;
  name: string;
  category: 'CITY_CENTER' | 'AIRPORT' | 'RAILWAY_STATION' | 'BUS_TERMINAL' | 'HOTEL' | 'ATTRACTION' | 'RESTAURANT' | 'INTERSECTION';
  coordinate: MapCoordinate;
  tags?: string[];
}

export interface MapEdge {
  id: string;
  fromNodeId: string;
  toNodeId: string;
  distanceMeters: number;
  averageSpeedKmph: number;
  estimatedDurationSeconds: number;
  roadType: 'HIGHWAY' | 'ARTERIAL' | 'URBAN' | 'COASTAL' | 'GHAT_ROAD' | 'WALKWAY';
  isOneWay: boolean;
  tollCostInr: number;
}

export interface RouteWaypoint {
  order: number;
  nodeId?: string;
  name: string;
  coordinate: MapCoordinate;
  arrivalTime?: string;
  departureTime?: string;
  dwellMinutes?: number;
}

export interface CalculatedRouteSegment {
  fromNodeId: string;
  toNodeId: string;
  distanceMeters: number;
  durationMinutes: number;
  mode: 'WALK' | 'DRIVE' | 'TRANSIT';
  polylineCoordinates: MapCoordinate[];
  turnByTurnInstructions: string[];
}

export interface OptimizedRoute {
  tripId?: string;
  dayNumber?: number;
  waypoints: RouteWaypoint[];
  segments: CalculatedRouteSegment[];
  totalDistanceMeters: number;
  totalDurationMinutes: number;
  svgPathData?: string; // Precomputed SVG path string for vector map renderer
}

export interface DistanceMatrixEntry {
  fromIndex: number;
  toIndex: number;
  distanceMeters: number;
  durationMinutes: number;
}
