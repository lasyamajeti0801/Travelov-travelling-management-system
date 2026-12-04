# Pull Request #007: Backend Authentication, JWT Rotation, RBAC Guards, and Rate Limiting

**Author:** Mounika (@mounika-backend)  
**Reviewer:** Kalyani (@kalyani-qa), Lasya (@lasya-frontend)  
**Status:** Merged  
**Target Branch:** `develop`  
**Source Branch:** `feature/mounika-backend-auth-and-security`  

---

## 1. Description & Business Value
Implements the core enterprise identity and security subsystem (`backend/src/auth` and `backend/src/security`), delivering registration, salted PBKDF2 password hashing, login brute-force account lockouts, JWT access/refresh token rotation, role-based access control (RBAC), sliding-window rate limiting, and persistent audit logging.

## 2. Changes Summary
- `backend/src/common/http.exceptions.ts`: Semantic HTTP exceptions (400, 401, 403, 404, 409, 500).
- `backend/src/common/response-builder.ts`: Consistent JSON response envelope `{ success, data, error, timestamp }`.
- `backend/src/common/router.ts`: Lightweight, high-throughput HTTP router supporting middleware chains and parametric paths.
- `backend/src/security/jwt.service.ts`: HS256 HMAC token generator with strict expiration checks and Base64URL encoding.
- `backend/src/security/security.guard.ts`: AuthGuard and RoleGuard middlewares.
- `backend/src/security/rate-limiter.ts`: Sliding-window rate limiter with Redis backing.
- `backend/src/security/audit-logger.service.ts`: Audit event dispatcher logging actor identity and state diffs.
- `backend/src/auth/auth.service.ts`: User registration with ₹1,000 welcome wallet credits, credential verification, and session invalidation.
- `backend/src/auth/auth.controller.ts`: REST endpoints for `/api/auth/register`, `/api/auth/login`, `/api/auth/refresh`, `/api/auth/me`, and `/api/auth/logout`.

## 3. Testing & Verification
- Validated password hashing and salt uniqueness.
- Verified rate limiting headers (`X-RateLimit-Limit`, `X-RateLimit-Remaining`).
- Total Source LOC grew to 7,782 across 117 files.
