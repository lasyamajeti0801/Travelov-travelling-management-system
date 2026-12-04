import * as fs from 'fs';
import * as path from 'path';
import { MapCoordinate, MapEdge, OptimizedRoute, RouteWaypoint, CalculatedRouteSegment } from '@travelov/types';
import { calculateHaversineDistanceMeters, calculateDistanceKm, estimateTravelTimeMinutes, coordinatesToSvgPolyline } from '@travelov/utilities';
import { computeDijkstraShortestPath, GraphEdge, optimizeTspRoute } from '@travelov/algorithms';

export class MapService {
  private static cachedEdges: MapEdge[] | null = null;
  private static adjacencyList: Map<string, GraphEdge[]> | null = null;

  private static loadEdges(): MapEdge[] {
    if (this.cachedEdges) return this.cachedEdges;
    const filePath = path.join(process.cwd(), 'data', 'routes', 'map-edges.data.json');
    if (fs.existsSync(filePath)) {
      const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      this.cachedEdges = data;
      this.buildGraph(data);
      return data;
    }
    return [];
  }

  private static buildGraph(edges: MapEdge[]): void {
    this.adjacencyList = new Map<string, GraphEdge[]>();
    for (const edge of edges) {
      if (!this.adjacencyList.has(edge.fromNodeId)) {
        this.adjacencyList.set(edge.fromNodeId, []);
      }
      this.adjacencyList.get(edge.fromNodeId)!.push({
        targetNodeId: edge.toNodeId,
        weight: edge.distanceMeters,
        edgeId: edge.id
      });

      if (!edge.isOneWay) {
        if (!this.adjacencyList.has(edge.toNodeId)) {
          this.adjacencyList.set(edge.toNodeId, []);
        }
        this.adjacencyList.get(edge.toNodeId)!.push({
          targetNodeId: edge.fromNodeId,
          weight: edge.distanceMeters,
          edgeId: edge.id
        });
      }
    }
  }

  static calculateDistance(p1: MapCoordinate, p2: MapCoordinate): { distanceMeters: number; distanceKm: number; durationMinutes: number } {
    const meters = calculateHaversineDistanceMeters(p1, p2);
    const km = calculateDistanceKm(p1, p2);
    const durationMinutes = estimateTravelTimeMinutes(p1, p2, 'CAB');
    return { distanceMeters: meters, distanceKm: km, durationMinutes };
  }

  static computeShortestPath(startNodeId: string, endNodeId: string): { path: string[]; totalDistanceMeters: number; durationMinutes: number } | null {
    this.loadEdges();
    if (!this.adjacencyList) return null;

    const result = computeDijkstraShortestPath(this.adjacencyList, startNodeId, endNodeId);
    if (!result) return null;

    const durationMinutes = Math.round((result.totalCost / 1000) / 60 * 60); // approx 60 km/h
    return {
      path: result.path,
      totalDistanceMeters: result.totalCost,
      durationMinutes
    };
  }

  static optimizeMultiStopRoute(waypoints: RouteWaypoint[]): OptimizedRoute {
    if (waypoints.length <= 1) {
      return {
        waypoints,
        segments: [],
        totalDistanceMeters: 0,
        totalDurationMinutes: 0
      };
    }

    const pointsWithCoords = waypoints.map(w => ({
      ...w,
      latitude: w.coordinate.latitude,
      longitude: w.coordinate.longitude
    }));

    // Run TSP 2-Opt optimization
    const tspResult = optimizeTspRoute(pointsWithCoords, 0, false);
    const orderedWaypoints: RouteWaypoint[] = tspResult.optimizedOrder.map((pt, idx) => ({
      order: idx + 1,
      name: pt.name,
      coordinate: pt.coordinate
    }));

    // Build segments between consecutive waypoints
    const segments: CalculatedRouteSegment[] = [];
    let totalDist = 0;
    let totalDur = 0;

    for (let i = 0; i < orderedWaypoints.length - 1; i++) {
      const from = orderedWaypoints[i]!;
      const to = orderedWaypoints[i + 1]!;
      const dist = calculateHaversineDistanceMeters(from.coordinate, to.coordinate);
      const dur = estimateTravelTimeMinutes(from.coordinate, to.coordinate, 'CAB');

      totalDist += dist;
      totalDur += dur;

      segments.push({
        fromNodeId: from.name,
        toNodeId: to.name,
        distanceMeters: dist,
        durationMinutes: dur,
        mode: 'DRIVE',
        polylineCoordinates: [from.coordinate, to.coordinate],
        turnByTurnInstructions: [`Drive from ${from.name} to ${to.name} (${Math.round(dist / 1000)} km)`]
      });
    }

    const coords = orderedWaypoints.map(w => w.coordinate);
    const { svgPath } = coordinatesToSvgPolyline(coords, 800, 500, 50);

    return {
      waypoints: orderedWaypoints,
      segments,
      totalDistanceMeters: totalDist,
      totalDurationMinutes: totalDur,
      svgPathData: svgPath
    };
  }
}
