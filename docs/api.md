# REST API Reference — Keystone Realty Advisor

Base URL: `/api` (proxied by `keystone_frontend` Nginx to `keystone_backend:8080`).

## 1. Authentication (`/api/auth`) — Public
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/auth/register` | Register a new `ROLE_USER` account |
| `POST` | `/api/auth/login` | Email/password login; returns JWT |
| `POST` | `/api/auth/google` | Google OAuth ID-token login; returns JWT |
| `POST` | `/api/auth/forgot-password` | Request password reset email token |
| `POST` | `/api/auth/reset-password` | Reset password using valid token |

## 2. Public Discovery Endpoints (`GET` — Public)
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/properties` | Paginated property search & filtering |
| `GET` | `/api/properties/featured` | Featured property listings |
| `GET` | `/api/properties/{identifier}` | Get property by numeric `id` or `slug` |
| `GET` | `/api/properties/slug/{slug}` | Get property by `slug` |
| `GET` | `/api/projects` | Paginated project search |
| `GET` | `/api/projects/featured` | Featured projects |
| `GET` | `/api/projects/{id}` | Get project by `id` |
| `GET` | `/api/projects/slug/{slug}` | Get project by `slug` |
| `GET` | `/api/developers` | List all developers |
| `GET` | `/api/developers/{slug}` | Get developer profile by `slug` |
| `GET` | `/api/settings/public` | Public site settings |
| `GET` | `/api/sitemap.xml`, `/sitemap.xml` | Dynamic XML sitemap (static + active properties + projects) |
| `GET` | `/actuator/health` | Service health check (DB & app status) |

## 3. Authenticated User Endpoints (`ROLE_USER` / `ROLE_ADMIN`)
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/users/profile` | Get current user profile |
| `PUT` | `/api/users/profile` | Update current user profile |
| `PUT` | `/api/users/password` | Change password |
| `GET` | `/api/favorites` | List saved favorite properties |
| `POST` | `/api/favorites/{propertyId}` | Add property to favorites |
| `DELETE` | `/api/favorites/{propertyId}` | Remove property from favorites |
| `POST` | `/api/enquiries` | Submit enquiry *(also `permitAll()` for guest leads)* |
| `GET` | `/api/enquiries/my` | List logged-in user's enquiries |
| `GET` | `/api/enquiries/{id}` | Get single enquiry (owner or admin) |

## 4. Admin Endpoints (`ROLE_ADMIN` Required)

### Dashboard, Users & Enquiries (`/api/admin`)
- `GET /api/admin/stats` — Platform counts & metrics
- `GET /api/admin/users` — List users
- `PATCH /api/admin/users/{id}/status` — Update user status
- `GET /api/admin/enquiries` — List all enquiries
- `PATCH /api/admin/enquiries/{id}/status` — Update enquiry status
- `PATCH /api/admin/enquiries/{id}/notes` — Update admin notes
- `DELETE /api/admin/enquiries/{id}` — Delete enquiry

### Property Management (`/api/properties`)
- `POST /api/properties` — Create property
- `PUT /api/properties/{id}` — Update property
- `DELETE /api/properties/{id}` — Delete property
- `PATCH /api/properties/{id}/status` — Update listing status
- `POST /api/properties/{id}/images` — Upload property images
- `DELETE /api/properties/{id}/images/{imageId}` — Delete property image
- `PUT /api/properties/{id}/images/{imageId}/primary` — Set primary image

### Project Management (`/api/admin/projects`)
- `GET /api/admin/projects`, `GET /api/admin/projects/{id}`
- `POST /api/admin/projects`, `PUT /api/admin/projects/{id}`, `DELETE /api/admin/projects/{id}`, `PATCH /api/admin/projects/{id}/status`
- `POST /api/admin/projects/{id}/images`, `POST /api/admin/projects/media/upload`, `DELETE /api/admin/projects/images/{imageId}`, `PATCH /api/admin/projects/{id}/cover/{imageId}`
- `POST /api/admin/projects/{id}/documents`, `DELETE /api/admin/projects/documents/{documentId}`
- `POST /api/admin/projects/{id}/configurations`, `PUT /api/admin/projects/configurations/{configId}`, `DELETE /api/admin/projects/configurations/{configId}`
- `POST /api/admin/projects/{id}/amenities`, `DELETE /api/admin/projects/amenities/{amenityId}`
- Also supports highlights, specifications, floor plans, and videos (`AdminProjectController.java`).

### Developer & Site Settings Management
- `/api/admin/developers`: `GET`, `GET /{id}`, `POST`, `PUT /{id}`, `POST /{id}/logo`, `DELETE /{id}`, `POST /seed-defaults`
- `/api/admin/settings`: `GET`, `PUT`
