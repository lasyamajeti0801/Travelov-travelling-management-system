import { GeoCoordinates } from '@travelov/types';
import { calculateHaversineDistanceMeters } from '@travelov/utilities';
import { PriorityQueue, GraphEdge } from './dijkstra';

export interface SpatialNode {
  id: string;
  coordinate: GeoCoordinates;
}

export function computeAStarShortestPath(
  nodes: Map<string, SpatialNode>,
  adjacencyList: Map<string, GraphEdge[]>,
  startNodeId: string,
  endNodeId: string
): { path: string[]; totalDistanceMeters: number } | null {
  const targetNode = nodes.get(endNodeId);
  if (!targetNode) return null;

  const gScore = new Map<string, number>();
  const fScore = new Map<string, number>();
  const cameFrom = new Map<string, string>();
  const openSet = new PriorityQueue<string>();

  gScore.set(startNodeId, 0);

  const startCoord = nodes.get(startNodeId)?.coordinate;
  const initialH = startCoord ? calculateHaversineDistanceMeters(startCoord, targetNode.coordinate) : 0;
  fScore.set(startNodeId, initialH);
  openSet.enqueue(startNodeId, initialH);

  while (!openSet.isEmpty()) {
    const current = openSet.dequeue()!;

    if (current === endNodeId) {
      const path: string[] = [current];
      let curr = current;
      while (cameFrom.has(curr)) {
        curr = cameFrom.get(curr)!;
        path.unshift(curr);
      }
      return { path, totalDistanceMeters: gScore.get(endNodeId) || 0 };
    }

    const currentG = gScore.get(current) ?? Infinity;
    const neighbors = adjacencyList.get(current) || [];

    for (const edge of neighbors) {
      const tentativeG = currentG + edge.weight;
      const neighborG = gScore.get(edge.targetNodeId) ?? Infinity;

      if (tentativeG < neighborG) {
        cameFrom.set(edge.targetNodeId, current);
        gScore.set(edge.targetNodeId, tentativeG);

        const neighborCoord = nodes.get(edge.targetNodeId)?.coordinate;
        const h = neighborCoord ? calculateHaversineDistanceMeters(neighborCoord, targetNode.coordinate) : 0;
        const f = tentativeG + h;
        fScore.set(edge.targetNodeId, f);
        openSet.enqueue(edge.targetNodeId, f);
      }
    }
  }

  return null;
}
