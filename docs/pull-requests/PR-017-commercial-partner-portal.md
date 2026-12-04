# Pull Request #017: Commercial Partner Portal Application

## Title
`feat(partner): build commercial partner portal for inventory, bookings, and payouts`

## Author
Nikhitha (@nikhitha-fintech)

**Status:** Merged

## Description
This PR introduces the complete Commercial Partner Portal (`apps/partner`) built using React 18, TypeScript, and shared Travelov UI/algorithm packages, adhering strictly to the zero external API constraint:

1. **Merchant Dashboard & Operations**:
   - `PartnerDashboardPage.tsx`: Live dashboard for hospitality and transit partners showing gross earnings (₹4.85L+), active bookings, inventory occupancy rates, and real-time today's arrival roster.

2. **Multi-Category Inventory Management**:
   - `HotelInventoryPage.tsx`: Room tier creation, capacity specifications, nightly pricing, live inventory counter, and instant sold-out toggle directly syncing with the 0/1 Knapsack optimizer.
   - `FleetInventoryPage.tsx`: Comprehensive vehicle fleet management (Toyota Innova Crysta, Maruti Ertiga, Honda City, 12-seater Tempo Travellers, Royal Enfield rentals), per-km rates, daily base fares, and maintenance status.
   - `ActivitiesInventoryPage.tsx`: Experience & tour packaging (Scuba diving, Dudhsagar Jeep safaris, luxury catamaran sunset cruises, heritage walks) with group capacity limits and certified guide tracking.

3. **Reservations & Service Fulfillment**:
   - `PartnerBookingsPage.tsx`: Real-time traveler reservation roster with offline voucher validation (`TRV-GOA-1092-A`), guest party size, contact phone, 95% net receivable computation, and interactive guest check-in/fulfillment workflow.

4. **Financial Settlements & Tax Compliance**:
   - `PartnerEarningsPage.tsx`: Payout transparency ledger detailing bi-weekly NEFT disbursements, 5% Travelov platform SaaS fees, 1% TDS deductions (Section 194C/194-O), and bank UTR numbers.
   - `PartnerKycProfilePage.tsx`: Certified vendor credentials, GSTIN registration, State Tourism Board licensing, and encrypted bank payout coordinates.

## Related Issue
Closes #017
