# Pull Request #015: Web Traveler Portal React 18 Application

## Title
`feat(web): build comprehensive traveler portal React 18 single-page application`

## Author
Lasya (@lasya-frontend)

**Status:** Merged

## Description
This PR introduces the complete frontend traveler portal application (`apps/web`) built with React 18 and pure TypeScript, adhering strictly to the architectural mandate of zero external third-party APIs:

1. **Brand Layout & Framework**:
   - `Navbar.tsx`: Responsive navigation with active route highlighting, quick action badges, and status indicator.
   - `Footer.tsx`: Rich footer with destination directories, technical disclosures (Zero External APIs, 100% Deterministic Engine), and platform links.
   - `App.tsx`: High-performance state-based router coordinating seamless navigation across all 8 major views.

2. **Traveler Experience Pages**:
   - `HomePage.tsx`: Hero visualizer, key value propositions, trending Indian destination cards (Goa, Manali, Jaipur, Varanasi, Kerala, etc.), and travel style filters.
   - `TripWizardPage.tsx`: Step-by-step interactive trip planner with budget sliders, party size steppers, transit preference selectors, and dietary toggles.
   - `ItineraryViewPage.tsx`: Day-wise timeline view with activity pin badges, transit duration badges, budget donut chart breakdown, and AI optimization metrics.
   - `InternalMapPage.tsx`: Pure offline SVG vector map viewer displaying Dijkstra shortest route polylines, coordinate markers, and interactive layer filters.
   - `CatalogExplorePage.tsx`: Offline catalog browser for destinations, luxury & budget stays, local dining spots, and cultural activities.
   - `CheckoutBookingPage.tsx`: Unified booking checkout with simulated payment gateways (Mock UPI, Mock NetBanking, Mock Credit Card, Travelov Wallet), refundable deposit calculations, and instant deterministic voucher generation.
   - `ExpenseHubPage.tsx`: Group expense ledger with category spending, member balance tracking, and automated Min-Cash-Flow debt settlement.
   - `GroupHubPage.tsx`: Real-time group decision polling (majority rule, instant vote casting) and synchronized trip chat stream.
   - `WalletPage.tsx`: Travelov wallet management with balance tracking, instant simulated top-ups, and audit ledger history.

3. **Type Safety & Integrity**:
   - Strict TypeScript compilation (`npx tsc --noEmit` clean with zero errors across the entire monorepo).
   - Seamless integration with `@travelov/types`, `@travelov/ui`, `@travelov/utilities`, and `@travelov/algorithms`.

## Related Issue
Closes #015
