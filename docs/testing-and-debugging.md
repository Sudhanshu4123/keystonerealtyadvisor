# Testing, QA & Debugging Playbook

## 1. Automated Checks & Test Suite

### Frontend Checks (`frontend/`)
1. **Route & SEO Consistency Check:**
   ```bash
   cd frontend
   npm run seo:check
   ```
   Verifies `programmaticSeoConfig.js`, `App.jsx`, `SitemapController.java`, `public/sitemap.xml`, `nginx.conf`, `nginx-ssl.conf`, and `robots.txt` match across all indexable static URLs and 301 aliases.
2. **Production Build & SSG Verification:**
   ```bash
   npm run build
   ```
   Runs `vite build` followed by `node scripts/prerender.mjs`, which asserts:
   - Exactly 1 `<h1>` per page (<= 70 chars)
   - Valid self-canonical `<link rel="canonical">`
   - Unique `<title>` and `<meta name="description">`
   - >= 300 words per page and `0` orphan pages
   - Deferred bundle scripts (no render-blocking `<script src>` in `<head>`)

### Backend Checks (`backend/`)
```bash
cd backend
mvn -B package
```
Runs unit tests (including `SitemapControllerTest`) and builds the Spring Boot executable JAR.

### Production Smoke Checks
- `curl -fsS https://keystonerealtyadvisor.com/actuator/health` → `{"status":"UP"}`
- `curl -sI https://keystonerealtyadvisor.com/non-existent-url` → `HTTP/2 404`
- `curl -sI https://keystonerealtyadvisor.com/flats-in-delhi` → `HTTP/2 301` to `/properties-in-delhi`

---

## 2. Common Debugging Playbook

### 1. Backend fails on startup: `JWT_SECRET must be configured and non-blank` (or `< 32 bytes`)
- **Cause:** `JwtTokenProvider.init()` requires a Base64/Base64URL secret decoding to at least 32 bytes.
- **Fix:** Check `application-dev.yml` (has a dev fallback) or set `JWT_SECRET` in environment / `.env`.

### 2. Local MySQL connection / import errors
- **Symptom:** `Access denied` or empty tables locally.
- **Fix:** Verify `DB_USERNAME` / `DB_PASSWORD` in `application-dev.yml` or env vars. To import a dump inside `mysql>` CLI on Windows, use forward slashes:
  ```sql
  USE keystonedb;
  SOURCE C:/path/to/keystone_backup.sql;
  ```

### 3. `npm run seo:check` fails
- **Cause:** A URL or alias was added to `programmaticSeoConfig.js` without updating `SitemapController.java`, `public/sitemap.xml`, `nginx.conf`, or `nginx-ssl.conf`.
- **Fix:** Read the exact mismatch printed by `seo-check.mjs` and update the missing file(s).

### 4. `502 Bad Gateway` after backend-only Docker deploy
- **Cause:** `keystone_backend` got a new container IP while `keystone_frontend` Nginx cached the old IP.
- **Fix:** Reload Nginx inside `keystone_frontend`:
  ```bash
  docker compose exec -T frontend nginx -s reload
  ```
  *(Automated in `.github/workflows/ci-cd.yml`.)*

### 5. `prerender.mjs` loads local snapshot instead of live properties
- **Cause:** `https://keystonerealtyadvisor.com/sitemap.xml` timed out (> 3.5s) or was unreachable during build, so it fell back to `frontend/scripts/sitemap-properties.json`.
- **Fix:** Ensure `sitemap-properties.json` is kept up to date or build in an environment that can reach `sitemap.xml`.
