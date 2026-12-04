# Pull Request #016: Admin Operations & Governance Portal

## Title
`feat(admin): implement enterprise administration and algorithmic governance portal`

## Author
Kalyani (@kalyani-devops)

**Status:** Merged

## Description
This PR introduces the complete Administrative Operations and Platform Governance application (`apps/admin`) built using React 18, TypeScript, and shared Travelov packages:

1. **Dashboard & Metric Monitoring**:
   - `DashboardOverviewPage.tsx`: Live telemetry displaying Gross Merchandise Value (GMV: ₹1.24 Cr+), booking count, registered traveler metrics, destination volume graphs, and latency benchmarks for in-memory Dijkstra, 2-Opt TSP, Knapsack, and Min-Cash-Flow algorithms.

2. **User & Identity Governance**:
   - `UserGovernancePage.tsx`: RBAC administration across `TRAVELER`, `PARTNER`, `ADMIN`, and `SUPPORT` roles. Enables immediate suspension/reactivation of accounts, wallet balance auditing, and multi-field search.

3. **Reservations & Dispute Resolution**:
   - `BookingGovernancePage.tsx`: Comprehensive platform reservation ledger, detailed multi-vendor order drawer, policy-based cancellation, and partial/full refund processing.

4. **Algorithmic Tuning & Control Center**:
   - `SystemConfigsPage.tsx`: Real-time configuration editor for heuristic AI affinity weights (Cost, Distance, Rating, Popularity), 2-Opt TSP max iterations, Knapsack step discretizations, platform commission percentage, and simulated gateway latencies.

5. **Content & Catalog Curation**:
   - `CatalogModerationPage.tsx`: Review moderation queue with automated flagging for sentiment and service disputes, plus offline destination seasonal toggles (Peak, Normal, Monsoon Alert, Off-Season) and cost index multipliers.

6. **Financial Ledger & Partner Disbursements**:
   - `FinancialLedgerPage.tsx`: Complete accounting overview including net platform commission, user wallet liabilities, and bi-weekly NEFT payout dispatches with 1% TDS and 5% fee deductions.

7. **Immutable Audit Trail**:
   - `AuditLogsPage.tsx`: Security event stream recording administrative actions, parameter adjustments, IP addresses, actor identities, and interactive JSON payload inspector.

## Related Issue
Closes #016
