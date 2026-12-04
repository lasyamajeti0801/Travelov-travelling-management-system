# Issue #017: Commercial Partner & Vendor Portal

## Description
Develop the commercial partner portal (`apps/partner`) in React 18 and TypeScript. This application empowers hotel operators, transit fleet owners, and local tour organizers across India to list offline inventory, set baseline and surge pricing, view upcoming traveler reservations, check in guests, and inspect bi-weekly NEFT disbursements with TDS certification.

## Objectives
- [x] Create React 18 SPA architecture in `apps/partner` with pure TypeScript and monorepo design system.
- [x] Build `PartnerSidebar.tsx` and `PartnerHeader.tsx` with business name, verified merchant badges, and navigation.
- [x] Build `PartnerDashboardPage.tsx`: Monthly gross revenue, active guest reservations, occupancy meters, and today's expected guest arrival schedule.
- [x] Build `HotelInventoryPage.tsx`: Room tier management (Deluxe, Villas, Cottages), nightly pricing, guest capacity, total vs available room counts, and sold-out toggles.
- [x] Build `FleetInventoryPage.tsx`: Transit fleet management (SUVs, Sedans, Tempo Travellers, Two-Wheelers), registration plates, daily base fares, per-km rates, chauffeur flags, and maintenance status.
- [x] Build `ActivitiesInventoryPage.tsx`: Curated tour packages (scuba diving, waterfalls, catamarans, heritage walks), rates per person, max batch sizes, and guide certifications.
- [x] Build `PartnerBookingsPage.tsx`: Real-time traveler reservation roster, voucher codes, guest contact info, net receivables (95%), and check-in/fulfillment workflow.
- [x] Build `PartnerEarningsPage.tsx`: Settlement history, bi-weekly NEFT transfer records with bank UTRs, 5% platform fee deduction, and 1% TDS certificates.
- [x] Build `PartnerKycProfilePage.tsx`: Legal entity registration, GSTIN, State Tourism Board license, and bank settlement coordinates.
- [x] Zero external APIs, strict TypeScript compliance (`tsc --noEmit` clean).

## Assignee
- Nikhitha (@nikhitha-fintech)
