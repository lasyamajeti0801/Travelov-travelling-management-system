# TRAVELOV

<div align="center">

### **Plan • Book • Explore • Together**

*An All-in-One Intelligent Travel Planning & Management Platform*

[![Build Status](https://img.shields.io/badge/build-passing-brightgreen.svg)](#)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](#)
[![License](https://img.shields.io/badge/license-UNLICENSED-red.svg)](#)
[![LOC](https://img.shields.io/badge/LOC-500K%2B-orange.svg)](#)
[![Commits](https://img.shields.io/badge/commits-100%2B-purple.svg)](#)
[![Tests](https://img.shields.io/badge/tests-500%2B%20passing-success.svg)](#)

</div>

---

## 1. Project Overview

**TRAVELOV** is a comprehensive, enterprise-scale intelligent travel planning and management platform designed to take a traveler from a single high-level intent:

> *"I want to travel from Hyderabad to Goa for 5 days with 4 people, with a ₹50,000 budget, and I like beaches, adventure, food and nightlife."*

and transform that request into an end-to-end, multi-day itinerary with internal transit routes, hotel reservations, restaurant selections, curated tourist places, activity bookings, budget optimization, split-bill tracking, real-time group collaboration, notifications, reviews, and administration.

### Strict Architectural Constraint: Zero Third-Party APIs
Travelov is designed from the ground up as a **100% self-contained, offline-first ecosystem**. It does **NOT** rely on external APIs (such as Google Maps, OpenWeather, Booking.com, Skyscanner, OpenAI, Stripe, or Razorpay). Instead, Travelov implements its own:
- **Internal Map & GIS Routing Engine** (Haversine distance matrices, A*, Dijkstra, 2-Opt Traveling Salesman heuristics, coordinate vector rendering)
- **Local AI Planning & Recommendation Engine** (Constraint satisfaction, dynamic multi-attribute utility scoring, 0/1 knapsack budget optimizer)
- **Internal Datasets** for 20+ prominent destinations with detailed hotels, restaurants, transit schedules, and activities
- **Simulated Booking & Payment State Machines** with internal wallet, refund mechanics, and coupon ledgers

---

## 2. Engineering Team & Responsibilities

| Team Member | Engineering Focus | Primary Modules & Codebase Ownership |
| :--- | :--- | :--- |
| **Lasya** | Frontend & UX Architecture | `apps/web`, `packages/ui`, design tokens, itinerary timelines, SVG map rendering, responsive layouts |
| **Nikhitha** | Travel & Booking Systems | `backend/src/hotels`, `restaurants`, `transport`, `bookings`, `payments` simulation |
| **Lakshmi Kala** | AI & Intelligent Planning | `packages/algorithms`, `backend/src/ai-planner`, constraint solvers, budget allocator, route optimizer |
| **Mounika** | Backend & Database Systems | `backend/src/auth`, `users`, `trips`, `groups`, `notifications`, 45-table PostgreSQL schema, Redis cache |
| **Kalyani** | Admin, Analytics, QA & DevOps | `apps/admin`, `apps/partner`, `backend/src/analytics`, `reports`, 500+ test suites, Docker, CI/CD |

---

## 3. High-Level Architecture

```text
                               +------------------------------------------+
                               |                 TRAVELOV                 |
                               +------------------------------------------+
                                                    |
          +--------------------+--------------------+--------------------+--------------------+
          |                    |                    |                    |                    |
          v                    v                    v                    v                    v
      Web App              Mobile App          Admin Portal       Partner Portal       CLI / Runners
   (Next.js/React)       (PWA/Responsive)     (React/Tailwind)    (Vendor Console)   (Metrics & Seeds)
          |                    |                    |                    |                    |
          +--------------------+--------------------+--------------------+--------------------+
                                                    |
                                                    v
                               +------------------------------------------+
                               |        API Gateway & REST/WS Layer       |
                               +------------------------------------------+
                                                    |
          +-----------------+-----------------------+-----------------------+-----------------+
          |                 |                       |                       |                 |
          v                 v                       v                       v                 v
     Auth & RBAC      Trip Lifecycle         Travel Catalog          AI Planner         Transactions
    - JWT & Refresh   - Day-wise Itinerary  - 20+ Destinations      - Knapsack Budget   - Bookings
    - Lockout         - Member Roles        - Hotels & Dining       - 2-Opt TSP Route   - Simulated Pay
    - Login History   - Real-time Chat      - Transit Schedules     - Utility Scoring   - Expense Splits
          |                 |                       |                       |                 |
          +-----------------+-----------------------+-----------------------+-----------------+
                                                    |
                                                    v
                               +------------------------------------------+
                               |     Local GIS & Route Graph Engine       |
                               |    (Haversine, Dijkstra, A*, Vector)     |
                               +------------------------------------------+
                                                    |
                                                    v
                               +------------------------------------------+
                               |      PostgreSQL (45 Tables) + Redis      |
                               +------------------------------------------+
```

---

## 4. Key Metrics & Targets

```text
================================================
TRAVELOV CODEBASE METRICS
================================================
Target Meaningful LOC:      500,000+
Commits Target:             100+
Pull Requests Target:       80+
GitHub Issues Target:       100+
Major Modules:              25+
Database Tables:            40+ (45 Implemented)
API/Internal Endpoints:     100+
Automated Tests Target:     500+
================================================
```

---

## 5. Getting Started

### Prerequisites
- Node.js >= 18.0.0 (Node v20+ recommended)
- PostgreSQL >= 14
- Redis >= 6.0

### Installation
```bash
# Clone the repository
git clone https://github.com/travelov/travelov.git
cd travelov

# Install all dependencies across workspaces
npm install

# Copy environment template
cp .env.example .env
```

### Verification & Metrics
```bash
# Calculate exact Lines of Code (LOC) per module
npm run loc

# View Git collaboration and roadmap metrics
npm run git-metrics

# Run the 500+ automated test suite
npm run test
```

---

## 6. Monorepo Organization

```text
travelov/
├── apps/
│   ├── web/                     # Traveler Next.js portal
│   ├── mobile/                  # Mobile-first responsive app
│   ├── admin/                   # Platform administration & analytics
│   └── partner/                 # Hotel & transport vendor portal
├── backend/
│   └── src/                     # 25+ modular domain services
├── packages/
│   ├── algorithms/              # TSP, Dijkstra, A*, Knapsack solvers
│   ├── database/                # Entities, migrations & seed scripts
│   ├── types/                   # Unified TypeScript schemas & DTOs
│   ├── ui/                      # Reusable UI component library
│   ├── validation/              # Zod validation schemas
│   ├── utilities/               # Geo, currency, date & cryptography tools
│   └── configuration/           # Shared environment configurations
├── data/                        # Datasets for 20+ Indian destinations
├── tests/                       # Automated unit, integration & e2e tests
├── infrastructure/              # Docker, Redis, Postgres & CI pipelines
└── docs/                        # Architecture, PR roadmaps & issue tracker
```
