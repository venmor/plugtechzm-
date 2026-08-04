---
goal: PlugTechZM storefront foundation implementation plan
version: 1.0
date_created: 2026-08-03
last_updated: 2026-08-03
owner: PlugTechZM Engineering
status: 'Completed'
tags: [feature, storefront, ecommerce, pwa, seo]
---

# Introduction

![Status: Completed](https://img.shields.io/badge/status-Completed-brightgreen)

This plan defines the first production-oriented storefront foundation for PlugTechZM using the existing static repository, with clear seams for a future modular monolith backend.

## 1. Requirements & Constraints

- **REQ-001**: Replace the placeholder todo application with a mobile-first PlugTechZM electronics storefront.
- **REQ-002**: Implement configurable product, category, condition, branch, RBAC, analytics, testimonial, and FAQ data.
- **REQ-003**: Provide customer flows for search, filtering, product details, wishlist, comparison, cart, recently viewed products, layby estimation, and WhatsApp inquiry.
- **REQ-004**: Add SEO, PWA, accessibility, deployment, documentation, and test foundations.
- **SEC-001**: Escape dynamic HTML values rendered from catalog data.
- **SEC-002**: Document security headers and future authentication controls.
- **CON-001**: Do not introduce package dependencies for version 1 because the repository starts as a dependency-free static website.
- **CON-002**: Preserve the provided empty `logoplugtech.jpg` file and provide a non-breaking rendered brand fallback.
- **GUD-001**: Keep implementation modular enough to migrate catalog and order logic to API-backed services later.
- **PAT-001**: Use browser-native ES modules with a dedicated `src/catalog.js` data boundary.

## 2. Implementation Steps

### Implementation Phase 1

- **GOAL-001**: Build the customer storefront and catalog experience.

| Task | Description | Completed | Date |
|------|-------------|-----------|------|
| TASK-001 | Replace `/home/hangoma/plugtechzm/index.html` with semantic PlugTechZM storefront markup, SEO metadata, trust sections, catalog surfaces, product dialog, cart drawer, and WhatsApp entry points. | Yes | 2026-08-03 |
| TASK-002 | Add `/home/hangoma/plugtechzm/styles.css` with responsive light/dark theme styling, sticky navigation, product cards, filters, comparison table, operations cockpit, dialogs, and mobile layouts. | Yes | 2026-08-03 |
| TASK-003 | Add `/home/hangoma/plugtechzm/src/catalog.js` with configurable catalog, condition, branch, RBAC, analytics, CMS, FAQ, and testimonial data. | Yes | 2026-08-03 |
| TASK-004 | Replace `/home/hangoma/plugtechzm/script.js` with product search, fuzzy matching, filters, sorting, wishlist, compare, cart, recently viewed, layby calculator, dialog, theme, and service worker registration logic. | Yes | 2026-08-03 |

### Implementation Phase 2

- **GOAL-002**: Add operational and production-readiness scaffolding.

| Task | Description | Completed | Date |
|------|-------------|-----------|------|
| TASK-005 | Add PWA files `/home/hangoma/plugtechzm/manifest.webmanifest` and `/home/hangoma/plugtechzm/sw.js`. | Yes | 2026-08-03 |
| TASK-006 | Add `/home/hangoma/plugtechzm/package.json` and `/home/hangoma/plugtechzm/tests/smoke.test.mjs` for dependency-free validation. | Yes | 2026-08-03 |
| TASK-007 | Add deployment files `/home/hangoma/plugtechzm/Dockerfile`, `/home/hangoma/plugtechzm/nginx.conf`, `/home/hangoma/plugtechzm/.dockerignore`, and `/home/hangoma/plugtechzm/.github/workflows/static-ci.yml`. | Yes | 2026-08-03 |
| TASK-008 | Add documentation files for README, architecture decision, API contract, security checklist, operations runbook, user manual, admin manual, quality checklists, database schema, seed data, and roadmap. | Yes | 2026-08-03 |

## 3. Alternatives

- **ALT-001**: Scaffold a full Next.js and NestJS monorepo immediately; rejected because it would add significant dependency and setup complexity before core product flows were validated.
- **ALT-002**: Keep all product data inside HTML; rejected because it would block future API migration and violate configurability requirements.
- **ALT-003**: Build only documentation without a working storefront; rejected because the repository needs a usable first screen.

## 4. Dependencies

- **DEP-001**: Modern browser with ES module support.
- **DEP-002**: Node.js 26 or compatible runtime for smoke tests.
- **DEP-003**: Python 3 for the local static development server.
- **DEP-004**: Nginx container image for Docker-based static hosting.

## 5. Files

- **FILE-001**: `/home/hangoma/plugtechzm/index.html` customer application shell.
- **FILE-002**: `/home/hangoma/plugtechzm/styles.css` design system and responsive styling.
- **FILE-003**: `/home/hangoma/plugtechzm/script.js` storefront behavior.
- **FILE-004**: `/home/hangoma/plugtechzm/src/catalog.js` configurable data boundary.
- **FILE-005**: `/home/hangoma/plugtechzm/manifest.webmanifest` PWA metadata.
- **FILE-006**: `/home/hangoma/plugtechzm/sw.js` offline app shell cache.
- **FILE-007**: `/home/hangoma/plugtechzm/tests/smoke.test.mjs` automated smoke test.
- **FILE-008**: `/home/hangoma/plugtechzm/docs/` product, architecture, security, operations, API, and roadmap documentation.
- **FILE-009**: `/home/hangoma/plugtechzm/db/schema.sql` and `/home/hangoma/plugtechzm/db/seed.sql` future PostgreSQL schema and seed draft.
- **FILE-010**: `/home/hangoma/plugtechzm/.env.example` future environment template.

## 6. Testing

- **TEST-001**: Run `npm test` to validate required files, catalog shape, unique product identifiers, search/PWA hooks, security headers documentation, and deployment scaffolding.
- **TEST-002**: Run a local static server and request `http://127.0.0.1:4173/` to verify the app shell is served.
- **TEST-003**: Validate implementation plan identifier declarations using the required duplicate checks.

## 7. Risks & Assumptions

- **RISK-001**: The current repository has no backend, database, payment provider, or authentication system, so this release is a production-ready frontend foundation rather than a complete transactional platform.
- **RISK-002**: Product imagery uses remote image URLs and should be replaced with owned product photography before commercial launch.
- **ASSUMPTION-001**: The provided `logoplugtech.jpg` is intentionally unavailable or incomplete, so the UI must render a text-based brand mark until a valid asset is supplied.
- **ASSUMPTION-002**: WhatsApp ordering is acceptable for version 1 while online payment integrations are designed later.

## 8. Related Specifications / Further Reading

- `/home/hangoma/plugtechzm/docs/adr/0001-static-storefront-foundation.md`
- `/home/hangoma/plugtechzm/docs/api-contract.md`
- `/home/hangoma/plugtechzm/docs/security-checklist.md`
- `/home/hangoma/plugtechzm/docs/operations-runbook.md`
