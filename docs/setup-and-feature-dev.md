# Setup & Feature Development Guide

## 1. Local Development Setup

### Prerequisites
- **Java 21** (Temurin / OpenJDK 21) & **Maven 3.9+**
- **Node.js 20+** & **npm**
- **MySQL 8.0** running locally on `localhost:3306`

### Database Setup
1. Create the local schema:
   ```sql
   CREATE DATABASE IF NOT EXISTS keystonedb CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```
2. *(Optional)* Import a production `.sql` dump:
   ```sql
   USE keystonedb;
   SOURCE C:/path/to/keystone_backup.sql;
   ```

### Backend (`backend/`)
- Config: `backend/src/main/resources/application.yml` + `application-dev.yml` (`spring.profiles.active=dev`).
- Default local DB: `jdbc:mysql://localhost:3306/keystonedb`, user `root`, password from `DB_PASSWORD` (blank by default).
- `JWT_SECRET`: `application-dev.yml` provides a Base64 dev fallback; override via `JWT_SECRET` env var if needed.
- Start backend:
  ```bash
  cd backend
  mvn spring-boot:run
  ```
  Runs on `http://localhost:8080`.

### Frontend (`frontend/`)
- Install & run Vite dev server:
  ```bash
  cd frontend
  npm ci
  npm run dev
  ```
  Vite proxies `/api` requests to `http://localhost:8080` (check `vite.config.js`).

## 2. Production Deployment & CI/CD
- **Automated (Recommended):** Push to `main` triggers `.github/workflows/ci-cd.yml` (`ci-frontend` + `ci-backend` → `deploy` to `/opt/keystone` via SSH/rsync + `docker compose up -d --remove-orphans`).
- **Required GitHub Secrets:** `VPS_HOST`, `VPS_USER`, `VPS_PORT`, `VPS_SSH_KEY`, `VPS_KNOWN_HOSTS`.
- **Manual fallback:** `deploy_keystone.py` (requires `DEPLOY_HOST`, `DEPLOY_PASSWORD` env vars).

## 3. Feature Development Workflow

### Adding a Backend Feature
1. **Entity & Repository:** Add/update JPA entity in `com.keystone.entity` and repository in `com.keystone.repository`.
2. **DTOs & Mapper:** Add request/response DTOs in `com.keystone.dto` and mapping logic in `com.keystone.mapper`.
3. **Service & Controller:** Implement business logic in `com.keystone.service` and REST endpoints in `com.keystone.controller`.
4. **Security:** Verify route permissions in `SecurityConfig.java` (`permitAll` vs `authenticated` vs `ROLE_ADMIN`).

### Adding a Frontend Page or SEO Landing Route
1. Create page component in `frontend/src/pages/public/` (or `admin/` / `user/`) and register `<Route>` in `frontend/src/App.jsx`.
2. Use `<SEO title="..." description="..." canonicalUrl="..." schema={...} />` (`title <= 60` chars, `description` 150–160 chars).
3. If the route is indexable:
   - Add programmatic slugs to `frontend/src/utils/programmaticSeoConfig.js`.
   - Keep `SitemapController.java` (`INDEXABLE_STATIC_PATHS`), `frontend/public/sitemap.xml`, `frontend/nginx.conf`, and `frontend/nginx-ssl.conf` in sync.
   - Add pre-render entry & rich content in `frontend/scripts/prerender.mjs`.
4. Always run `npm run seo:check` and `npm run build` before pushing.
