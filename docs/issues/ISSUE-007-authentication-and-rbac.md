# Issue #007: Implement JWT Authentication, Password Policies & RBAC

**Labels:** `backend`, `auth`, `security`  
**Assignee:** Mounika (@mounika-backend)  
**Status:** Closed (Resolved by PR #007)  

---

### Description
Implement robust authentication, JWT token signing, refresh token rotation, account lockout defense against brute-force attacks, and RBAC guards for the 8 platform roles without external OAuth or auth providers.

### Acceptance Criteria
- [x] Salted PBKDF2 password hashing (no plain-text passwords).
- [x] Account lockout after 5 consecutive failed login attempts.
- [x] HS256 JWT access and refresh token generation with expiration.
- [x] AuthGuard and RoleGuard middlewares.
- [x] Sliding-window rate limiting middleware.
- [x] Welcome wallet bonus credit initialization.
