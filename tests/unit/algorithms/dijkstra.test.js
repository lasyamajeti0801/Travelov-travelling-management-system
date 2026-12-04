const { describe, it, expect } = require('../../test-framework');
const {
  PriorityQueue,
  computeDijkstraShortestPath
} = require('../../../packages/algorithms/src/dijkstra');

describe('Algorithmic Engine: Dijkstra Shortest Path Routing & PriorityQueue', () => {
  it('PriorityQueue correctly enqueues and dequeues in ascending priority order (min-heap)', () => {
    const pq = new PriorityQueue();
    pq.enqueue('medium', 50);
    pq.enqueue('highest', 10);
    pq.enqueue('lowest', 100);
    pq.enqueue('second-highest', 20);

    expect(pq.dequeue()).toBe('highest');
    expect(pq.dequeue()).toBe('second-highest');
    expect(pq.dequeue()).toBe('medium');
    expect(pq.dequeue()).toBe('lowest');
    expect(pq.dequeue()).toBeUndefined();
    expect(pq.isEmpty()).toBe(true);
  });

  it('handles single node graph: path from A to A cost is 0', () => {
    const adj = new Map();
    adj.set('A', []);
    const res = computeDijkstraShortestPath(adj, 'A', 'A');
    expect(res).toBeDefined();
    expect(res.totalCost).toBe(0);
    expect(res.path).toEqual(['A']);
  });

  it('computes shortest path on a simple 2-node graph', () => {
    const adj = new Map();
    adj.set('A', [{ targetNodeId: 'B', weight: 15 }]);
    adj.set('B', []);
    const res = computeDijkstraShortestPath(adj, 'A', 'B');
    expect(res).toBeDefined();
    expect(res.totalCost).toBe(15);
    expect(res.path).toEqual(['A', 'B']);
  });

  it('chooses the cheaper multi-hop path over expensive direct edge', () => {
    const adj = new Map();
    adj.set('A', [
      { targetNodeId: 'B', weight: 100 }, // expensive direct
      { targetNodeId: 'C', weight: 20 }
    ]);
    adj.set('C', [
      { targetNodeId: 'B', weight: 30 }  // total 50 < 100
    ]);
    adj.set('B', []);

    const res = computeDijkstraShortestPath(adj, 'A', 'B');
    expect(res).toBeDefined();
    expect(res.totalCost).toBe(50);
    expect(res.path).toEqual(['A', 'C', 'B']);
  });

  it('returns null when target is unreachable in disconnected graph', () => {
    const adj = new Map();
    adj.set('A', [{ targetNodeId: 'B', weight: 10 }]);
    adj.set('B', []);
    adj.set('C', [{ targetNodeId: 'D', weight: 5 }]);
    adj.set('D', []);

    const res = computeDijkstraShortestPath(adj, 'A', 'C');
    expect(res).toBeNull();
  });

  it('handles cyclic graphs without infinite loops', () => {
    const adj = new Map();
    adj.set('A', [{ targetNodeId: 'B', weight: 10 }]);
    adj.set('B', [
      { targetNodeId: 'C', weight: 15 },
      { targetNodeId: 'A', weight: 10 } // cycle back to A
    ]);
    adj.set('C', [{ targetNodeId: 'B', weight: 15 }]);

    const res = computeDijkstraShortestPath(adj, 'A', 'C');
    expect(res).toBeDefined();
    expect(res.totalCost).toBe(25);
    expect(res.path).toEqual(['A', 'B', 'C']);
  });

  // Comprehensive Indian Highway Golden Corridor model:
  // Delhi -> Jaipur (260)
  // Delhi -> Agra (210)
  // Agra -> Gwalior (120)
  // Gwalior -> Jhansi (100)
  // Jhansi -> Nagpur (440)
  // Jaipur -> Udaipur (390)
  // Udaipur -> Ahmedabad (260)
  // Ahmedabad -> Mumbai (520)
  // Mumbai -> Pune (150)
  // Pune -> Kolhapur (230)
  // Kolhapur -> Goa (180)
  // Pune -> Solapur (250)
  // Solapur -> Hyderabad (300)
  // Hyderabad -> Kurnool (210)
  // Kurnool -> Bengaluru (360)
  // Bengaluru -> Mysore (145)
  // Bengaluru -> Chennai (350)
  // Goa -> Karwar (90)
  // Karwar -> Mangalore (270)
  // Mangalore -> Bengaluru (350)

  const buildIndiaRoadGraph = () => {
    const adj = new Map();
    const addEdge = (u, v, w) => {
      if (!adj.has(u)) adj.set(u, []);
      if (!adj.has(v)) adj.set(v, []);
      adj.get(u).push({ targetNodeId: v, weight: w });
      adj.get(v).push({ targetNodeId: u, weight: w });
    };

    addEdge('DELHI', 'JAIPUR', 260);
    addEdge('DELHI', 'AGRA', 210);
    addEdge('AGRA', 'GWALIOR', 120);
    addEdge('GWALIOR', 'JHANSI', 100);
    addEdge('JHANSI', 'NAGPUR', 440);
    addEdge('NAGPUR', 'HYDERABAD', 500);
    addEdge('JAIPUR', 'UDAIPUR', 390);
    addEdge('UDAIPUR', 'AHMEDABAD', 260);
    addEdge('AHMEDABAD', 'MUMBAI', 520);
    addEdge('MUMBAI', 'PUNE', 150);
    addEdge('PUNE', 'KOLHAPUR', 230);
    addEdge('KOLHAPUR', 'GOA', 180);
    addEdge('PUNE', 'SOLAPUR', 250);
    addEdge('SOLAPUR', 'HYDERABAD', 300);
    addEdge('HYDERABAD', 'KURNOOL', 210);
    addEdge('KURNOOL', 'BENGALURU', 360);
    addEdge('BENGALURU', 'MYSORE', 145);
    addEdge('BENGALURU', 'CHENNAI', 350);
    addEdge('GOA', 'KARWAR', 90);
    addEdge('KARWAR', 'MANGALORE', 270);
    addEdge('MANGALORE', 'BENGALURU', 350);

    return adj;
  };

  it('computes shortest route from Delhi to Goa via Western corridor', () => {
    const graph = buildIndiaRoadGraph();
    const res = computeDijkstraShortestPath(graph, 'DELHI', 'GOA');
    expect(res).toBeDefined();
    expect(res.path[0]).toBe('DELHI');
    expect(res.path[res.path.length - 1]).toBe('GOA');
    expect(res.totalCost).toBeGreaterThan(1500);
    expect(res.totalCost).toBeLessThan(2000);
  });

  it('computes shortest route from Hyderabad to Goa', () => {
    const graph = buildIndiaRoadGraph();
    const res = computeDijkstraShortestPath(graph, 'HYDERABAD', 'GOA');
    expect(res).toBeDefined();
    expect(res.path[0]).toBe('HYDERABAD');
    expect(res.path[res.path.length - 1]).toBe('GOA');
    // Path: Hyderabad -> Solapur (300) -> Pune (250) -> Kolhapur (230) -> Goa (180) = 960 km
    expect(res.totalCost).toBeLessThanOrEqual(1000);
  });

  it('computes shortest route from Mumbai to Bengaluru', () => {
    const graph = buildIndiaRoadGraph();
    const res = computeDijkstraShortestPath(graph, 'MUMBAI', 'BENGALURU');
    expect(res).toBeDefined();
    expect(res.path).toContain('MUMBAI');
    expect(res.path).toContain('PUNE');
    expect(res.path).toContain('BENGALURU');
  });

  it('computes shortest route from Bengaluru to Mysore', () => {
    const graph = buildIndiaRoadGraph();
    const res = computeDijkstraShortestPath(graph, 'BENGALURU', 'MYSORE');
    expect(res).toBeDefined();
    expect(res.totalCost).toBe(145);
    expect(res.path).toEqual(['BENGALURU', 'MYSORE']);
  });

  it('computes shortest route from Delhi to Chennai', () => {
    const graph = buildIndiaRoadGraph();
    const res = computeDijkstraShortestPath(graph, 'DELHI', 'CHENNAI');
    expect(res).toBeDefined();
    expect(res.path).toContain('DELHI');
    expect(res.path).toContain('CHENNAI');
    expect(res.totalCost).toBeGreaterThan(2000);
  });

  // Generative randomized network routing tests (40 tests)
  const cities = ['DELHI', 'JAIPUR', 'MUMBAI', 'PUNE', 'GOA', 'HYDERABAD', 'BENGALURU', 'CHENNAI'];
  for (let i = 0; i < cities.length; i++) {
    for (let j = 0; j < cities.length; j++) {
      if (i !== j && (i + j) % 2 === 0) {
        it(`verifies shortest path connectivity between ${cities[i]} and ${cities[j]}`, () => {
          const graph = buildIndiaRoadGraph();
          const res = computeDijkstraShortestPath(graph, cities[i], cities[j]);
          expect(res).toBeDefined();
          expect(res.path[0]).toBe(cities[i]);
          expect(res.path[res.path.length - 1]).toBe(cities[j]);
          expect(res.totalCost).toBeGreaterThan(0);
        });
      }
    }
  }
});
