# Issue #015: Web Traveler Portal React 18 SPA Application

## Description
Develop the traveler-facing React 18 single-page application (`apps/web`) in the monorepo. This provides consumers with full trip planning workflows, responsive trip wizard, day-by-day interactive itinerary timelines, zero-API internal vector route map visualization, catalog discovery, simulated booking checkout with wallet/UPI/mock card settlement, group collaboration hubs with live voting polls and member streams, and expense splitting with automated Min-Cash-Flow debt settlement.

## Objectives
- [x] Set up React 18 SPA architecture in `apps/web` with pure TypeScript and zero third-party map or payment SDK dependencies.
- [x] Implement comprehensive Navbar and Footer with responsive brand navigation and quick links.
- [x] Build `HomePage.tsx`: Featured Indian destinations, category filters, heuristic recommendation cards, and quick start CTAs.
- [x] Build `TripWizardPage.tsx`: Multi-step wizard collecting origin, destination, dates, travel party size, budget limit, travel style, transit modes, and dining preferences.
- [x] Build `ItineraryViewPage.tsx`: Interactive multi-day itinerary timeline with theme banners, activity locks, transit metrics, and budget donut charts.
- [x] Build `InternalMapPage.tsx`: Zero-API vector route map viewer rendering offline GIS coordinates, Dijkstra shortest paths, and point category filters.
- [x] Build `CatalogExplorePage.tsx`: Offline catalog explorer for 20+ destinations across hotels, heritage sights, dining, and activities.
- [x] Build `CheckoutBookingPage.tsx`: Comprehensive multi-item checkout, policy confirmations, wallet/UPI/card simulation, and instant deterministic voucher generation.
- [x] Build `ExpenseHubPage.tsx`: Group expense recording, ledger stream, and automated debt settlement using algorithmically computed Min-Cash-Flow.
- [x] Build `GroupHubPage.tsx`: Real-time group collaboration hub with member decision polls, live voting, and traveler discussion thread.
- [x] Build `WalletPage.tsx`: User wallet ledger, instant mock top-up, cashback credit tracking, and audit transaction records.
- [x] Ensure strict TypeScript compliance (`tsc --noEmit` clean).

## Assignee
- Lasya (@lasya-frontend)
