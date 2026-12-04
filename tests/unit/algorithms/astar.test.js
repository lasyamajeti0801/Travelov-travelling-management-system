const { describe, it, expect } = require('../../test-framework');
const { computeAStarShortestPath } = require('../../../packages/algorithms/src/astar');
const { computeDijkstraShortestPath } = require('../../../packages/algorithms/src/dijkstra');
const { calculateHaversineDistanceMeters } = require('../../../packages/utilities/src/geo.utils');

describe('Algorithmic Engine: A* Heuristic Pathfinding with Geodesic Distance', () => {
  // Spatial node registry with coordinates
  const createSpatialGraph = () => {
    const nodes = new Map();
    const adj = new Map();

    const addNode = (id, lat, lon) => {
      nodes.set(id, { id, coordinate: { latitude: lat, longitude: lon } });
      adj.set(id, []);
    };

    const addEdge = (u, v) => {
      const p1 = nodes.get(u).coordinate;
      const p2 = nodes.get(v).coordinate;
      const dist = calculateHaversineDistanceMeters(p1, p2);
      adj.get(u).push({ targetNodeId: v, weight: dist });
      adj.get(v).push({ targetNodeId: u, weight: dist });
    };

    // Goa regional nodes
    addNode('AIRPORT', 15.3808, 73.8314);
    addNode('PANAJI', 15.4989, 73.8278);
    addNode('CANDOLIM', 15.5173, 73.7634);
    addNode('CALANGUTE', 15.5439, 73.7554);
    addNode('BAGA', 15.5553, 73.7517);
    addNode('ANJUNA', 15.5841, 73.7439);
    addNode('OLD_GOA', 15.5009, 73.9116);
    addNode('PONDA', 15.4050, 74.0150);
    addNode('MARGAO', 15.2832, 73.9862);
    addNode('PALOLEM', 15.0100, 74.0232);

    addEdge('AIRPORT', 'PANAJI');
    addEdge('AIRPORT', 'MARGAO');
    addEdge('PANAJI', 'CANDOLIM');
    addEdge('PANAJI', 'OLD_GOA');
    addEdge('CANDOLIM', 'CALANGUTE');
    addEdge('CALANGUTE', 'BAGA');
    addEdge('BAGA', 'ANJUNA');
    addEdge('OLD_GOA', 'PONDA');
    addEdge('MARGAO', 'PONDA');
    addEdge('MARGAO', 'PALOLEM');

    return { nodes, adj };
  };

  it('computes shortest path from Airport to Baga beach via coastal corridor', () => {
    const { nodes, adj } = createSpatialGraph();
    const res = computeAStarShortestPath(nodes, adj, 'AIRPORT', 'BAGA');
    expect(res).toBeDefined();
    expect(res.path[0]).toBe('AIRPORT');
    expect(res.path[res.path.length - 1]).toBe('BAGA');
    expect(res.totalDistanceMeters).toBeGreaterThan(20000);
    expect(res.totalDistanceMeters).toBeLessThan(60000);
  });

  it('returns null if start or end node does not exist in spatial registry', () => {
    const { nodes, adj } = createSpatialGraph();
    const res = computeAStarShortestPath(nodes, adj, 'AIRPORT', 'NON_EXISTENT_NODE');
    expect(res).toBeNull();
  });

  it('returns null if destination node is disconnected', () => {
    const { nodes, adj } = createSpatialGraph();
    nodes.set('ISOLATED', { id: 'ISOLATED', coordinate: { latitude: 15.1, longitude: 73.9 } });
    adj.set('ISOLATED', []);

    const res = computeAStarShortestPath(nodes, adj, 'AIRPORT', 'ISOLATED');
    expect(res).toBeNull();
  });

  it('A* result length matches Dijkstra result on identical graph (heuristic admissibility)', () => {
    const { nodes, adj } = createSpatialGraph();
    const astarRes = computeAStarShortestPath(nodes, adj, 'AIRPORT', 'PALOLEM');
    const dijkstraRes = computeDijkstraShortestPath(adj, 'AIRPORT', 'PALOLEM');

    expect(astarRes).toBeDefined();
    expect(dijkstraRes).toBeDefined();
    expect(astarRes.totalDistanceMeters).toBe(dijkstraRes.totalCost);
    expect(astarRes.path).toEqual(dijkstraRes.path);
  });

  it('A* matches Dijkstra for Candolim to Ponda cross-state route', () => {
    const { nodes, adj } = createSpatialGraph();
    const astarRes = computeAStarShortestPath(nodes, adj, 'CANDOLIM', 'PONDA');
    const dijkstraRes = computeDijkstraShortestPath(adj, 'CANDOLIM', 'PONDA');

    expect(astarRes.totalDistanceMeters).toBe(dijkstraRes.totalCost);
    expect(astarRes.path).toEqual(dijkstraRes.path);
  });

  // Generative routing across all regional pairs
  const testPoints = ['AIRPORT', 'PANAJI', 'CANDOLIM', 'CALANGUTE', 'BAGA', 'ANJUNA', 'OLD_GOA', 'PONDA', 'MARGAO', 'PALOLEM'];
  for (let i = 0; i < testPoints.length; i++) {
    for (let j = 0; j < testPoints.length; j++) {
      if (i !== j && (i + j) % 3 === 0) {
        it(`verifies A* routing from ${testPoints[i]} to ${testPoints[j]}`, () => {
          const { nodes, adj } = createSpatialGraph();
          const res = computeAStarShortestPath(nodes, adj, testPoints[i], testPoints[j]);
          expect(res).toBeDefined();
          expect(res.path[0]).toBe(testPoints[i]);
          expect(res.path[res.path.length - 1]).toBe(testPoints[j]);
          expect(res.totalDistanceMeters).toBeGreaterThan(0);
        });
      }
    }
  }
});
