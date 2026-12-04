import { GeoCoordinates } from '@travelov/types';
import { calculateHaversineDistanceMeters } from '@travelov/utilities';

/**
 * Calculates total tour length for a sequence of points.
 */
export function calculateTourDistanceMeters(route: GeoCoordinates[]): number {
  let dist = 0;
  for (let i = 0; i < route.length - 1; i++) {
    dist += calculateHaversineDistanceMeters(route[i]!, route[i + 1]!);
  }
  return dist;
}

/**
 * Solves the Traveling Salesperson Problem (TSP) using Nearest Neighbor initialization
 * followed by 2-Opt iterative local search optimization.
 * Can preserve fixed start (e.g. hotel) and fixed end (e.g. hotel).
 */
export function optimizeTspRoute<T extends { latitude: number; longitude: number }>(
  points: T[],
  fixedStartIndex = 0,
  isClosedLoop = false
): { optimizedOrder: T[]; initialDistanceMeters: number; optimizedDistanceMeters: number } {
  const n = points.length;
  if (n <= 3) {
    const d = calculateTourDistanceMeters(points);
    return { optimizedOrder: [...points], initialDistanceMeters: d, optimizedDistanceMeters: d };
  }

  // 1. Initial Nearest-Neighbor greedy tour starting from fixedStartIndex
  const visited = new Set<number>();
  const tour: number[] = [fixedStartIndex];
  visited.add(fixedStartIndex);

  while (tour.length < n) {
    const last = tour[tour.length - 1]!;
    let nearestIdx = -1;
    let minD = Infinity;

    for (let i = 0; i < n; i++) {
      if (!visited.has(i)) {
        const d = calculateHaversineDistanceMeters(points[last]!, points[i]!);
        if (d < minD) {
          minD = d;
          nearestIdx = i;
        }
      }
    }

    if (nearestIdx !== -1) {
      tour.push(nearestIdx);
      visited.add(nearestIdx);
    } else {
      break;
    }
  }

  const initialDistance = calculateTourDistanceMeters(tour.map(i => points[i]!));

  // 2. Iterative 2-Opt edge swap improvement
  let improved = true;
  let iterations = 0;
  const maxIterations = 200;

  while (improved && iterations < maxIterations) {
    improved = false;
    iterations++;

    // Keep start node fixed (i starts from 1)
    for (let i = 1; i < n - 1; i++) {
      for (let k = i + 1; k < n; k++) {
        // Calculate cost change of swapping edges
        const pA = points[tour[i - 1]!]!;
        const pB = points[tour[i]!]!;
        const pC = points[tour[k]!]!;
        const pD = k + 1 < n ? points[tour[k + 1]!]! : (isClosedLoop ? points[tour[0]!]! : null);

        const currentCost = calculateHaversineDistanceMeters(pA, pB) +
          (pD ? calculateHaversineDistanceMeters(pC, pD) : 0);
        const newCost = calculateHaversineDistanceMeters(pA, pC) +
          (pD ? calculateHaversineDistanceMeters(pB, pD) : 0);

        if (newCost < currentCost) {
          // Perform 2-opt reverse on sub-array [i..k]
          let left = i;
          let right = k;
          while (left < right) {
            const temp = tour[left]!;
            tour[left] = tour[right]!;
            tour[right] = temp;
            left++;
            right--;
          }
          improved = true;
        }
      }
    }
  }

  const optimizedOrder = tour.map(i => points[i]!);
  const optimizedDistance = calculateTourDistanceMeters(optimizedOrder);

  return {
    optimizedOrder,
    initialDistanceMeters: initialDistance,
    optimizedDistanceMeters: optimizedDistance
  };
}
