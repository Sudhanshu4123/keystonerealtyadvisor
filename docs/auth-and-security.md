# Authentication & Security Architecture

## 1. Application Authentication (`backend/src/main/java/com/keystone/security/`)
- **Stateless JWT:** `SessionCreationPolicy.STATELESS` in `SecurityConfig.java`. `JwtAuthenticationFilter` reads `Authorization: Bearer <token>`, validates via `JwtTokenProvider` (HMAC-SHA256, requires Base64/Base64URL secret decoding to >= 32 bytes), and populates `SecurityContextHolder`.
- **Password Hashing:** `BCryptPasswordEncoder` (`SecurityConfig.passwordEncoder()`).
- **Google OAuth Login:** `POST /api/auth/google` verifies Google ID tokens using `GOOGLE_CLIENT_ID`.
- **Password Reset:** `POST /api/auth/forgot-password` generates a time-limited `PasswordResetToken` (default 15 mins via `RESET_PASSWORD_EXPIRATION_MINUTES`) and emails a reset link via `EmailService`; expired tokens are purged by `TokenCleanupScheduler`.

## 2. Role-Based Access Control (RBAC) — `SecurityConfig.java`
- **Public (`permitAll`):**
  - `/api/auth/**`, `/api/sitemap.xml`, `/sitemap.xml`, `/actuator/health`, `/uploads/**`, `/error`
  - `GET /api/properties/**`, `GET /api/projects/**`, `GET /api/developers/**`, `GET /api/settings/public`
  - `POST /api/enquiries` (guest lead capture)
- **Authenticated (`ROLE_USER` or `ROLE_ADMIN`):**
  - `/api/users/**`, `/api/favorites/**`, `/api/enquiries/my`, `/api/enquiries/{id}`
- **Admin Only (`ROLE_ADMIN`):**
  - `/api/admin/**`, `/actuator/**` (except `/actuator/health`)
  - `POST`/`PUT`/`PATCH`/`DELETE` on `/api/properties/**` and `/api/projects/**`

## 3. Web & Nginx Security (`frontend/nginx.conf`, `deploy_keystone.py`)
- **CORS (`CorsConfig.java`):** Restricted to `CORS_ALLOWED_ORIGINS` (production: `https://keystonerealtyadvisor.com,https://www.keystonerealtyadvisor.com`).
- **Rate Limiting (`nginx.conf`):**
  - `auth_limit`: `5r/m` on `/api/auth/*`
  - `enquiry_limit`: `10r/m` on `/api/enquiries`
  - `api_limit`: `30r/s` on general `/api/*`
- **Security Headers & CSP:** `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Strict-Transport-Security` (HSTS), `Permissions-Policy`, and strict `Content-Security-Policy` headers.
- **Admin/Auth Route Protection:** `/admin/*`, `/dashboard/*`, `/login`, `/register`, `/forgot-password`, `/reset-password` send `X-Robots-Tag: noindex, nofollow` and `Cache-Control: no-store, no-cache`.

## 4. Infrastructure & CI/CD Hardening
- **Docker Network Isolation:** `keystone_mysql` is only on `backend_net` (no host port `3306` binding).
- **CI/CD (`.github/workflows/ci-cd.yml`):** Least-privilege `permissions: contents: read`, `persist-credentials: false`, strict SSH host-key verification (`VPS_KNOWN_HOSTS`), and `.env` / `backups/` / `uploads/` protected from `rsync --delete`.
- **VPS Hardening:** See [security/vps-hardening.md](../security/vps-hardening.md) for UFW, `sshd_config`, Certbot TLS, and daily backups.
