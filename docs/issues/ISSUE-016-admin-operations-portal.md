# Issue #016: Admin Operations & Platform Governance Portal

## Description
Develop the enterprise administrative dashboard application (`apps/admin`) in React 18 and TypeScript. This operational command center enables platform administrators to govern user identities, monitor booking settlements, dynamically tune in-memory algorithmic weights and solver constraints, moderate traveler reviews, review and dispatch partner payouts, and inspect immutable audit logs.

## Objectives
- [x] Create React 18 SPA architecture in `apps/admin` with pure TypeScript and shared monorepo packages.
- [x] Implement `AdminSidebar.tsx` and `AdminHeader.tsx` with role badges, cluster health indicators, and fast route switching.
- [x] Build `DashboardOverviewPage.tsx`: Operational KPIs (GMV, Bookings, Users), in-memory algorithm latency monitors (Dijkstra, 2-Opt TSP, Knapsack, Min-Cash-Flow), and destination volume distributions.
- [x] Build `UserGovernancePage.tsx`: Account administration, role assignments (TRAVELER, ADMIN, PARTNER, SUPPORT), account suspension toggles, and wallet liability tracking.
- [x] Build `BookingGovernancePage.tsx`: Complete reservation ledger, booking status state transitions, cancellation fee applications, and refund dispatching.
- [x] Build `SystemConfigsPage.tsx`: Live dynamic tuning controls for heuristic AI weights (budget, proximity, rating, popularity), algorithmic constraints (TSP iterations, Knapsack step INR, max daily km), and financial policies (commission %, grace hours, penalty %).
- [x] Build `CatalogModerationPage.tsx`: Traveler review moderation queue with offensive content flags and offline destination registry with seasonal switches.
- [x] Build `FinancialLedgerPage.tsx`: Settled GMV, platform commission ledger, user wallet liability balance, and commercial partner payouts with TDS deductions.
- [x] Build `AuditLogsPage.tsx`: Append-only immutable audit trail with actor details, action filters, IP origins, and JSON payload inspector.
- [x] Zero external API dependencies, strict TypeScript compliance (`tsc --noEmit` clean).

## Assignee
- Kalyani (@kalyani-devops)
