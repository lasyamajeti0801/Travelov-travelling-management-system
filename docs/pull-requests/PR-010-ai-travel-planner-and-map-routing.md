# Pull Request #010: AI Travel Planner Engine, Heuristic Optimizer, and Map Routing

**Author:** Lakshmi Kala (@lakshmikala-ai)  
**Reviewer:** Nikhitha (@nikhitha-booking), Lasya (@lasya-frontend)  
**Status:** Merged  
**Target Branch:** `develop`  
**Source Branch:** `feature/lakshmikala-ai-planner-and-maps`  

---

## 1. Description & Business Value
Implements Travelov's signature intelligent travel planner (`backend/src/ai-planner`, `backend/src/maps`, and `backend/src/recommendations`). In accordance with the strictly **Zero External API** directive, this engine ingests trip constraints (origin, destination, dates, party size, total budget, preferences), runs multi-criteria scoring on hotels and restaurants, solves a 0/1 knapsack for activities, executes 2-Opt TSP for day route minimization, and outputs a complete, day-wise travel plan with budget breakdown and vector map routes.

## 2. Changes Summary
- `backend/src/maps/map.service.ts`: Local GIS graph loading, Dijkstra shortest path finding, and SVG vector polyline path generator.
- `backend/src/maps/map.controller.ts`: REST endpoints for distance, shortest path, and multi-stop route optimization.
- `backend/src/ai-planner/ai-planner.service.ts`: End-to-end trip planning engine coordinating budget allocation (Transport 28%, Hotel 32%, Food 18%, Activities 12%, Local Transit 6%, Buffer 4%), hotel/restaurant scoring, knapsack activity selection, and day slotting.
- `backend/src/ai-planner/ai-planner.controller.ts`: Endpoint for `POST /api/ai-planner/plan`.
- `backend/src/recommendations/recommendation.service.ts`: Weighted scoring recommendation engine for destinations and activities based on interests and seasonal profiles.
- `backend/src/recommendations/recommendation.controller.ts`: Endpoints for `/api/recommendations/destinations` and `/api/recommendations/activities`.

## 3. Testing & Verification
- Validated end-to-end trip planning workflow for the Goa 5-day / 4-traveler / ₹50,000 budget test case.
- Verified LOC: AI LOC grew to 991 LOC; total codebase reached 9,111 LOC across 150 files.
