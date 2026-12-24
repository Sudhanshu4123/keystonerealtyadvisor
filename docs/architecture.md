# System Architecture — Keystone Realty Advisor

## 1. High-Level Topology

```text
Internet (HTTPS :443 / HTTP :80)
   │
   ▼
Host Nginx (Ubuntu VPS — TLS/Certbot, Security Headers, 301 Redirects)
   │  proxy_pass http://127.0.0.1:${HTTP_PORT:-3002}
   ▼
[frontend] keystone_frontend (Nginx 1.27 Alpine, container :80)
   ├── Serves React 18 SPA + SSG Prerendered HTML (/dist)
   ├── Enforces 301 SEO aliases ($seo_redirect) & real 404s ($spa_known)
   ├── Rate limits /api/auth/*, /api/enquiries, /api/*
   └── Proxies /api/* & /uploads/* ──(frontend_net)──▶ [backend] keystone_backend (Spring Boot 3.3.4, Java 21, :8080)
                                                               │
                                                        (backend_net - internal only)
                                                               │
                                                               ▼
                                                        [mysql] keystone_mysql (MySQL 8.0.36, :3306)
```

## 2. Container & Network Isolation (`docker-compose.yml`)
- **`frontend_net`:** Bridges `keystone_frontend` and `keystone_backend`.
- **`backend_net`:** Bridges `keystone_backend` and `keystone_mysql`. MySQL port `3306` is **not** published to the host (`expose` only).
- **Persistent Named Volumes:**
  - `mysql_data` → `/var/lib/mysql`
  - `uploads_data` → `/app/uploads`
  - `certbot_conf` → `/etc/letsencrypt` (ro in frontend)
  - `certbot_www` → `/var/www/certbot` (ro in frontend)

## 3. Frontend & SSG Prerendering (`frontend/`)
- **Framework:** React 18, React Router v6, Axios, Lucide icons, Vite 5.
- **SSG Pipeline (`npm run build`):**
  1. `vite build` bundles the SPA into `frontend/dist/`.
  2. `node scripts/prerender.mjs` reads `dist/index.html`, generates `dist/app.html` (clean SPA shell without homepage canonical), and pre-renders static HTML shells for:
     - Core pages (`/`, `/properties`, `/properties-in-*`, `/projects`, `/developers`, `/advisory`, `/contact`, `/terms`, `/privacy`)
     - Programmatic pages (`PROGRAMMATIC_PAGES` in `src/utils/programmaticSeoConfig.js`)
     - Dynamic property pages (`/properties/<slug>`) using `sitemap.xml` / `sitemap-properties.json` + `propertySeoOverrides.js`
     - Dynamic project pages (`/projects/<slug>`) merging `FEATURED_PROJECTS` and live sitemap projects.
  3. Post-build verification enforces: 1 `<h1>` (<=70 chars), valid self-canonical, >=300 words, 0 orphan pages, and deferred scripts.
- **Client-Side SEO (`src/components/common/SEO.jsx`):** Dynamically updates `<title>`, `<meta name="description">`, OpenGraph, Twitter Cards, canonical URL, and `#keystone-jsonld-schema` on route changes.

## 4. Backend (`backend/`)
- **Framework:** Spring Boot 3.3.4 (Web, Data JPA, Security, Validation, Actuator, Mail, JJWT 0.12.6, Cloudinary SDK).
- **Layering:** `controller` → `service` → `mapper` → `repository` → `entity` (MySQL).
- **Media Storage:** `FileStorageService` supports Cloudinary (`cloudinary.*`) and local `/app/uploads` fallback.
- **Scheduled Jobs:** `TokenCleanupScheduler` cleans expired `PasswordResetToken` records.

## 5. CI/CD Pipeline (`.github/workflows/ci-cd.yml`)
1. **CI (`ci-frontend` + `ci-backend`):** Runs on every push/PR to `main` (`npm run seo:check`, `npm run build`, `mvn -B package`).
2. **CD (`deploy`):** Runs on `main` pushes/manual dispatch after CI passes; syncs code to `/opt/keystone` via `rsync --delete` (preserving `.env`, backups, uploads), restores `chmod 700 scripts/*.sh`, rebuilds and restarts Docker Compose, reloads Nginx upstream, and verifies `/actuator/health`.
