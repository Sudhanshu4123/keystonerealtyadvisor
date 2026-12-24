# AGENTS.md — Keystone Realty Advisor Repository Guide

This file gives coding agents and contributors the exact layout, commands, invariants, and verification rules for `keystonerealtyadvisor-main`.

## 1. Repository Layout
- `backend/` — Spring Boot 3.3.4 (Java 21, Maven) REST API + JPA/Hibernate (MySQL 8.0)
- `frontend/` — React 18 + Vite 5 SPA + SSG prerendering (`scripts/prerender.mjs`) + Nginx (`nginx.conf`, `nginx-ssl.conf`)
- `scripts/` — VPS provisioning, backup, and restore scripts (`setup-vps.sh`, `backup.sh`, `restore.sh`)
- `docs/` — Project documentation (`prd.md`, `architecture.md`, `database.md`, `api.md`, `setup-and-feature-dev.md`, `auth-and-security.md`, `testing-and-debugging.md`, `SEO_DEPLOYMENT.md`)
- `security/` — VPS hardening guide (`vps-hardening.md`)
- `.github/workflows/ci-cd.yml` — Automated GitHub Actions CI/CD pipeline
- `docker-compose.yml` — Production 3-service stack (`mysql`, `backend`, `frontend`)

## 2. Build, Test & Verification Commands

### Frontend (`frontend/`)
- Install dependencies: `npm ci`
- Dev server: `npm run dev`
- **SEO consistency check (mandatory on any route/SEO/Nginx change):** `npm run seo:check`
- **Production build + SSG prerender:** `npm run build` (`vite build && node scripts/prerender.mjs`)

### Backend (`backend/`)
- Run unit tests & package JAR: `mvn -B package`
- Run locally (`dev` profile): `mvn spring-boot:run`
- Note: `application-dev.yml` includes a Base64 fallback `JWT_SECRET` for local dev only; `prod` requires `JWT_SECRET` via environment.

## 3. Critical Project Invariants
1. **Zero Demo/Fake Data:** Never seed mock/placeholder properties or fake stats in production.
2. **SEO Single Source of Truth:**
   - Programmatic landing URLs and aliases are defined in `frontend/src/utils/programmaticSeoConfig.js`.
   - `App.jsx`, `SitemapController.java`, `public/sitemap.xml`, `nginx.conf`, `nginx-ssl.conf`, and `robots.txt` MUST stay in sync (`npm run seo:check` enforces this).
   - Property-level curated SEO titles (<= 60 chars) and descriptions (150–160 chars) live in `frontend/src/utils/propertySeoOverrides.js` and are shared by `PropertyDetailPage.jsx` and `scripts/prerender.mjs`.
   - `index.html` holds the site-wide `RealEstateAgent` + `Organization` + `WebSite` JSON-LD; pages with custom schemas (`/contact`, `/terms`, `/privacy`, `/projects`, `/projects/signature-global-city-63a-sector-63a-gurgaon`) replace that block in `prerender.mjs` and `<SEO schema={...} />`.
3. **Security:**
   - Never commit `.env`, `.sql`, `.dump`, `.bak`, or private keys.
   - `SecurityConfig.java` uses stateless JWT (`JwtAuthenticationFilter`) and `ROLE_ADMIN` for all `/api/admin/**` and write operations on `/api/properties/**` and `/api/projects/**`.
   - `mysql` container port `3306` is internal-only (`backend_net`); never bind it to `0.0.0.0`.
4. **Scripts Permissions:** `scripts/*.sh` must remain executable (`chmod 700`) on the VPS for cron backups.
