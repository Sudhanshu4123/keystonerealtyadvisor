# Product Requirements Document (PRD) — Keystone Realty Advisor

## 1. Product Vision & Scope
**Keystone Realty Advisor** is a production real estate advisory, property discovery, and developer showcase platform serving buyers, tenants, investors, and NRIs across **Delhi NCR** (Gurugram, New Delhi, Dwarka, Noida, Greater Noida) and **Mumbai**.

Unlike open classifieds marketplaces, Keystone curates verified residential and commercial inventory with RERA due diligence, guided site inspections, and direct advisory consultation.

## 2. Target User Personas
1. **Homebuyers & Investors (Public Visitors):** Search verified 2/3/4/5 BHK apartments, independent builder floors, luxury villas, and commercial spaces by city, locality, budget, and configuration; submit property enquiries or book site visits.
2. **Registered Users (`ROLE_USER`):** Sign up via email/password or Google OAuth, save favorite properties, track submitted enquiries, and manage their profile.
3. **Executive Admins (`ROLE_ADMIN`):** Manage property listings, RERA-registered projects, developer profiles, user account statuses, enquiry pipeline/notes, and site-wide settings.

## 3. Core Functional Modules

### 3.1 Public Discovery & Advisory Portal
- **Home Page (`/`):** Hero search, featured projects, featured properties, developer ticker, and popular search links.
- **Property Search (`/properties` & `/properties/:identifier`):** Multi-filter search (city, locality, listing type `SALE`/`RENT`/`LEASE`, property type, bedrooms, price range, furnished status, sorting, pagination) and rich detail pages with image gallery, specs, amenities, and enquiry modal.
- **Programmatic & City SEO Landing Pages:** Dedicated indexable pages for high-intent searches (`/3-bhk-flats-in-gurgaon`, `/4-bhk-flats-in-gurgaon`, `/flats-for-sale-in-gurugram`, `/flats-for-sale-in-noida`, `/flats-for-sale-in-dwarka`, `/builder-floors-in-gurgaon`, `/properties-in-delhi`, `/properties-in-gurugram`, `/properties-in-noida`, etc.).
- **Projects & Developers (`/projects`, `/projects/:slug`, `/developers`, `/developers/:slug`):** Developer portfolios, project configurations, floor plans, amenities, highlights, documents, and RERA details.
- **Advisory & Trust Pages (`/advisory`, `/contact`, `/terms`, `/privacy`, `/sitemap`, `/entity-map`):** Advisory scope, consultation form, legal policies, and HTML/XML sitemaps.

### 3.2 User Account & Engagement
- Email/password registration & login, Google Sign-In, forgot/reset password via email token.
- User Dashboard (`/dashboard`), Favorites (`/dashboard/favorites`), My Enquiries (`/dashboard/enquiries`), Profile (`/dashboard/profile`).

### 3.3 Admin Console (`/admin/*`)
- **Dashboard (`/admin`):** Platform statistics (`/api/admin/stats`).
- **Properties (`/admin/properties`):** Full CRUD, multi-image upload (Cloudinary / local storage), primary image selection, status updates (`AVAILABLE`, `UNDER_OFFER`, `SOLD`, `RENTED`, `OFF_MARKET`).
- **Projects (`/admin/projects`):** Full CRUD, cover image, gallery images, brochures/documents, unit configurations, floor plans, amenities, highlights, specifications, and videos.
- **Developers (`/admin/developers`):** Full CRUD + logo upload + default seeding.
- **Enquiries & Users (`/admin/enquiries`, `/admin/users`):** Lead status workflow (`NEW`, `CONTACTED`, `SITE_VISIT_SCHEDULED`, `NEGOTIATION`, `CLOSED`, `SPAM`), internal notes, and user status management.
- **Site Settings (`/admin/settings`):** Configurable public contact/hero/site settings.

## 4. Non-Functional Requirements
- **SEO & Crawlability:** Static Site Generation (`prerender.mjs`) for core, programmatic, property, and project URLs; unique `<h1>` (<=70 chars), `<title>` (<=60 chars), `<meta name="description">` (150–160 chars), self-canonical `<link>`, JSON-LD structured data, `sitemap.xml`, and `0` orphan pages.
- **Security:** Stateless JWT auth, BCrypt password hashing, strict RBAC, rate limiting at Nginx, isolated MySQL container network, HTTPS/TLS with HSTS.
- **Reliability:** Zero demo/placeholder data in production; automated daily MySQL + uploads backups (`scripts/backup.sh`).
