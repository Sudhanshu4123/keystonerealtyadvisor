# Database Schema & Operations — Keystone Realty Advisor

- **Engine:** MySQL `8.0.36` (`keystone_mysql` container in prod; `localhost:3306` in dev)
- **Database Name:** `keystonedb`
- **ORM:** Hibernate / Spring Data JPA (`ddl-auto: update` in `application-dev.yml` and `application-prod.yml`)

## 1. Core Entities & Tables

### Users & Authentication
- **`User`** (`users`): User accounts (`id`, `name`, `email`, `password`, `phone`, `role` [`ROLE_USER`, `ROLE_ADMIN`], `status` [`ACTIVE`, `BLOCKED`, etc.], `provider`, `createdAt`, `updatedAt`).
- **`PasswordResetToken`** (`password_reset_tokens`): One-time password reset tokens linked to `User` with expiry timestamp (cleaned periodically by `TokenCleanupScheduler`).

### Properties
- **`Property`** (`properties`): Core listing entity (`id`, `title`, `slug`, `description`, `price`, `city`, `location`, `societyName`, `propertyType` [`APARTMENT`, `STUDIO`, `INDEPENDENT_HOUSE`, `DUPLEX`, `INDEPENDENT_FLOOR`, `VILLA`, `FARM_HOUSE`, `PENTHOUSE`, `TOWNHOUSE`, `ESTATE`, `COMMERCIAL`, `OFFICE`, `RETAIL_SHOP`, `LAND`, `PLOT`], `listingType` [`SALE`, `RENT`, `LEASE`, `PG_CO_LIVING`], `status` [`AVAILABLE`, `UNDER_OFFER`, `SOLD`, `RENTED`, `OFF_MARKET`], `bedrooms`, `bathrooms`, `balconies`, `area`, `builtUpArea`, `carpetArea`, `furnished`, `amenities`, `furnishingDetails`, PG/commercial extended fields, `createdAt`, `updatedAt`).
- **`PropertyImage`** (`property_images`): Gallery images linked to `Property` (`imageUrl` / `imagePath`, `isPrimary`, `displayOrder`).

### Projects & Developers
- **`Developer`** (`developers`): Builder profiles (`id`, `name`, `slug`, `logoUrl`, `description`, `establishedYear`, `completedProjects`, `ongoingProjects`, `website`, `reraInfo`, etc.).
- **`Project`** (`projects`): RERA-registered real estate developments linked to `Developer` (`id`, `name`, `slug`, `city`, `locality`, `projectType`, `status`, `reraNumber`, `possessionDate`, `minPrice`, `maxPrice`, `priceType`, `coverImageUrl`, `shortDescription`, `description`, `isFeatured`).
- **Project Child Entities:**
  - `ProjectImage` (`project_images`) — categorized by `ProjectImageType`
  - `ProjectConfiguration` (`project_configurations`) — unit types, bedrooms, area (`AreaUnit`), price
  - `ProjectFloorPlan` (`project_floor_plans`) — floor plan images & dimensions
  - `ProjectAmenity` (`project_amenities`) — categorized by `AmenityCategory`
  - `ProjectHighlight` (`project_highlights`) — key selling points
  - `ProjectSpecification` (`project_specifications`) — categorized by `SpecificationCategory`
  - `ProjectDocument` (`project_documents`) — brochures/RERA docs (`ProjectDocumentType`)
  - `ProjectVideo` (`project_videos`) — walkthroughs (`VideoType`)

### Engagement & Configuration
- **`Enquiry`** (`enquiries`): Buyer/tenant enquiries linked optionally to `Property`, `Project`, and `User` (`name`, `email`, `phone`, `message`, `status` [`EnquiryStatus`], `adminNotes`, `createdAt`).
- **`Favorite`** (`favorites`): Saved properties join table between `User` and `Property`.
- **`SiteSetting`** (`site_settings`): Key-value public/admin configuration pairs (`SiteAndDeveloperDataInitializer` seeds defaults if absent).

## 2. Backup & Restore Procedures
- **Automated Backup (`scripts/backup.sh`):** Runs daily at 02:00 AM via cron on the VPS; dumps `keystonedb` via `docker exec keystone_mysql mysqldump --single-transaction` and archives `/app/uploads` into `/opt/keystone/backups/`.
- **Manual Restore (`scripts/restore.sh`):** Restores a `.sql.gz` dump into `keystone_mysql`.
- **Local Import:**
  ```sql
  USE keystonedb;
  SOURCE C:/path/to/keystone_backup.sql;
  ```
