import { GeoCoordinates } from '@travelov/types';
import { TRANSIT_SPEEDS_KMPH } from '@travelov/configuration';

const EARTH_RADIUS_METERS = 6371000; // Mean Earth radius in meters
const DEG_TO_RAD = Math.PI / 180;
const RAD_TO_DEG = 180 / Math.PI;

/**
 * Calculates great-circle distance between two points on a sphere using the Haversine formula.
 * Returns distance in meters.
 */
export function calculateHaversineDistanceMeters(p1: GeoCoordinates, p2: GeoCoordinates): number {
  const phi1 = p1.latitude * DEG_TO_RAD;
  const phi2 = p2.latitude * DEG_TO_RAD;
  const deltaPhi = (p2.latitude - p1.latitude) * DEG_TO_RAD;
  const deltaLambda = (p2.longitude - p1.longitude) * DEG_TO_RAD;

  const a =
    Math.sin(deltaPhi / 2) * Math.sin(deltaPhi / 2) +
    Math.cos(phi1) * Math.cos(phi2) * Math.sin(deltaLambda / 2) * Math.sin(deltaLambda / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return Math.round(EARTH_RADIUS_METERS * c);
}

/**
 * Returns distance in kilometers with 2-decimal precision.
 */
export function calculateDistanceKm(p1: GeoCoordinates, p2: GeoCoordinates): number {
  const meters = calculateHaversineDistanceMeters(p1, p2);
  return Math.round((meters / 1000) * 100) / 100;
}

/**
 * Calculates initial compass bearing in degrees (0 - 360) from p1 to p2.
 */
export function calculateBearingDegrees(p1: GeoCoordinates, p2: GeoCoordinates): number {
  const phi1 = p1.latitude * DEG_TO_RAD;
  const phi2 = p2.latitude * DEG_TO_RAD;
  const deltaLambda = (p2.longitude - p1.longitude) * DEG_TO_RAD;

  const y = Math.sin(deltaLambda) * Math.cos(phi2);
  const x =
    Math.cos(phi1) * Math.sin(phi2) -
    Math.sin(phi1) * Math.cos(phi2) * Math.cos(deltaLambda);

  const theta = Math.atan2(y, x);
  return (theta * RAD_TO_DEG + 360) % 360;
}

/**
 * Estimates travel duration in minutes based on distance and transit mode.
 * Factors in city traffic buffer for road transport.
 */
export function estimateTravelTimeMinutes(
  p1: GeoCoordinates,
  p2: GeoCoordinates,
  mode: keyof typeof TRANSIT_SPEEDS_KMPH = 'CAB'
): number {
  const distanceKm = calculateDistanceKm(p1, p2);
  const speed = TRANSIT_SPEEDS_KMPH[mode] || 45;
  const rawHours = distanceKm / speed;
  let totalMinutes = rawHours * 60;

  // Add realistic urban traffic and boarding buffer
  if (mode === 'CAB' || mode === 'RENTAL_CAR' || mode === 'BUS') {
    totalMinutes = totalMinutes * 1.25 + 5; // 25% traffic margin + 5 min pickup
  } else if (mode === 'FLIGHT') {
    totalMinutes += 120; // 2 hours security/boarding buffer
  } else if (mode === 'TRAIN') {
    totalMinutes += 30;  // 30 mins station buffer
  }

  return Math.max(5, Math.round(totalMinutes));
}

/**
 * Generates an SVG path string from a sequence of geo coordinates normalized to an SVG viewBox.
 */
export function coordinatesToSvgPolyline(
  coords: GeoCoordinates[],
  width = 800,
  height = 500,
  padding = 40
): { svgPath: string; points: { x: number; y: number }[] } {
  if (coords.length === 0) return { svgPath: '', points: [] };

  const lats = coords.map(c => c.latitude);
  const lngs = coords.map(c => c.longitude);

  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);

  const latRange = maxLat - minLat || 0.01;
  const lngRange = maxLng - minLng || 0.01;

  const points = coords.map(c => {
    // Invert Y axis for SVG (north is up)
    const x = padding + ((c.longitude - minLng) / lngRange) * (width - 2 * padding);
    const y = height - padding - ((c.latitude - minLat) / latRange) * (height - 2 * padding);
    return { x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 };
  });

  const svgPath = points.reduce((acc, pt, idx) => {
    return idx === 0 ? `M ${pt.x} ${pt.y}` : `${acc} L ${pt.x} ${pt.y}`;
  }, '');

  return { svgPath, points };
}
