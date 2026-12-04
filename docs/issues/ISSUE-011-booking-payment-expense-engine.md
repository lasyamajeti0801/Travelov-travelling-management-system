# Issue #011: Implement Simulated Booking Engine, Payment Gateway, and Group Expense Splits

**Labels:** `bookings`, `payments`, `wallet`, `expenses`, `debt-simplifier`  
**Assignee:** Nikhitha (@nikhitha-booking)  
**Status:** Closed (Resolved by PR #011)  

---

### Description
Implement the core transactional services of Travelov: simulated multi-service booking engine, simulated multi-method payment processor, user wallet credit balance and ledger, promotional coupon verification, and group trip expense split tracking with Minimum Cash Flow debt simplification.

### Acceptance Criteria
- [x] Multi-item simulated booking creation with tax calculation, reference codes, and audit logging.
- [x] Simulated payment transaction processing for UPI, Cards, Net Banking, and Travelov Wallet.
- [x] User wallet balance management with ₹2,500 initial bonus credits and transactional ledger history.
- [x] Promotional coupon validation engine with percentage and flat discount rules.
- [x] Group expense splitting supporting Equal, Percentage, Exact Amount, and Share splits.
- [x] Algorithmic debt simplification using Minimum Cash Flow to minimize interpersonal transactions.
