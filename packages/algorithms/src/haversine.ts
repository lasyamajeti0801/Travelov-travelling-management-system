import { GeoCoordinates, DistanceMatrixEntry } from '@travelov/types';
import { calculateHaversineDistanceMeters, estimateTravelTimeMinutes } from '@travelov/utilities';

/**
 * Computes an NxN symmetric distance and travel duration matrix for a set of geographic locations.
 */
export function buildDistanceMatrix(locations: GeoCoordinates[]): DistanceMatrixEntry[][] {
  const n = locations.length;
  const matrix: DistanceMatrixEntry[][] = [];

  for (let i = 0; i < n; i++) {
    matrix[i] = [];
    for (let j = 0; j < n; j++) {
      if (i === j) {
        matrix[i]![j] = {
          fromIndex: i,
          toIndex: j,
          distanceMeters: 0,
          durationMinutes: 0
        };
      } else {
        const p1 = locations[i]!;
        const p2 = locations[j]!;
        const dist = calculateHaversineDistanceMeters(p1, p2);
        const duration = estimateTravelTimeMinutes(p1, p2, 'CAB');
        matrix[i]![j] = {
          fromIndex: i,
          toIndex: j,
          distanceMeters: dist,
          durationMinutes: duration
        };
      }
    }
  }

  return matrix;
}

/**
 * Finds the nearest geographic point to a given reference point from a list of candidates.
 */
export function findNearestPoint<T extends { latitude: number; longitude: number }>(
  target: GeoCoordinates,
  candidates: T[]
): { nearest: T; distanceMeters: number; index: number } | null {
  if (candidates.length === 0) return null;

  let bestIndex = 0;
  let minDistance = Infinity;

  for (let i = 0; i < candidates.length; i++) {
    const candidate = candidates[i]!;
    const dist = calculateHaversineDistanceMeters(target, candidate);
    if (dist < minDistance) {
      minDistance = dist;
      bestIndex = i;
    }
  }

  return {
    nearest: candidates[bestIndex]!,
    distanceMeters: minDistance,
    index: bestIndex
  };
}
