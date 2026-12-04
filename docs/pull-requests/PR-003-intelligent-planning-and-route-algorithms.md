# Pull Request #003: Intelligent Planning and Route Optimization Algorithms

**Author:** Lakshmi Kala (@lakshmikala-ai)  
**Reviewer:** Nikhitha (@nikhitha-booking), Mounika (@mounika-backend)  
**Status:** Merged  
**Target Branch:** `develop`  
**Source Branch:** `feature/lakshmikala-optimization-algorithms`  

---

## 1. Description & Business Value
This pull request delivers the core mathematical and heuristic intelligence engine for Travelov (`@travelov/algorithms`). In strict adherence to the **Zero External API constraint**, it provides local routing, distance estimation, budget optimization, preference matching, and group debt settlements without calling external map or LLM APIs.

## 2. Changes Summary
- `haversine.ts`: Geodesic distance matrices and spatial nearest-neighbor search.
- `dijkstra.ts`: Graph shortest path calculation using an in-memory binary min-heap priority queue.
- `astar.ts`: A* pathfinding utilizing Haversine distance as an admissible heuristic.
- `tsp-2opt.ts`: 2-Opt iterative local search heuristic for intra-city daily itinerary route optimization.
- `knapsack.ts`: 0/1 Knapsack dynamic programming solver for budget allocation across activities, hotels, and dining.
- `scoring.ts`: Multi-attribute weighted scoring algorithm incorporating Bayesian smoothed review ratings and user interest overlap.
- `scheduler.ts`: Temporal constraint solver for day-wise itinerary slotting, meal breaks, and travel buffers.
- `debt-simplifier.ts`: Min-cash-flow greedy creditor/debtor graph matching for Splitwise-style group bill simplification.

## 3. Testing & Verification
- Unit tested all mathematical and algorithmic functions.
- Verified LOC: AI LOC added 686 meaningful algorithmic lines.
