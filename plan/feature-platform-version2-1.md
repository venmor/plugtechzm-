---
goal: PlugTechZM Version 2 modular platform implementation plan
version: 2.0
date_created: 2026-08-03
last_updated: 2026-08-04
owner: PlugTechZM Engineering
status: 'Completed'
tags: [feature, nextjs, nestjs, prisma, admin, storefront]
---

# Introduction

![Status: Completed](https://img.shields.io/badge/status-Completed-green)

This plan migrates PlugTechZM from a Version 1 static single-page prototype into a Version 2 modular platform with separate customer and business-management experiences.

## 1. Requirements & Constraints

- **REQ-001**: Remove the Version 1 root `index.html`, `styles.css`, and `script.js` single-page application entry points.
- **REQ-002**: Create a Next.js customer storefront under `/home/hangoma/plugtechzm/apps/web` with server-rendered routes and image optimization.
- **REQ-003**: Create a separate Next.js business admin route at `/admin` for product management, inventory, orders, layby, RBAC, and audit views.
- **REQ-004**: Create a NestJS API under `/home/hangoma/plugtechzm/apps/api` with modules for auth, catalog, inventory, orders, layby, notifications, audit, and health.
- **REQ-005**: Create a PostgreSQL Prisma schema under `/home/hangoma/plugtechzm/prisma/schema.prisma`.
- **REQ-006**: Update all WhatsApp flows to use local number `0770848728` and international number `260770848728`.
- **REQ-007**: Replace monolithic styling with feature CSS modules and keep only global design tokens in `apps/web/src/app/globals.css`.
- **SEC-001**: Keep demo authentication disabled by default until persistent users and password hashes are configured.
- **SEC-002**: Add API validation pipes and DTO validation for write-oriented endpoints.
- **CON-001**: Preserve clear workspace boundaries between `apps/web`, `apps/api`, `packages/shared`, `packages/config`, and `prisma`.
- **GUD-001**: Use shared domain data and types instead of duplicating catalog and RBAC structures across apps.
- **PAT-001**: Use Next.js App Router server components for route shells and client components only where interactivity is required.

## 2. Implementation Steps

### Implementation Phase 1

- **GOAL-001**: Create the modular workspace foundation.

| Task | Description | Completed | Date |
|------|-------------|-----------|------|
| TASK-001 | Update `/home/hangoma/plugtechzm/package.json` to a workspace root with scripts for web, API, Prisma, tests, typecheck, and build. | Yes | 2026-08-03 |
| TASK-002 | Add `/home/hangoma/plugtechzm/packages/config/tsconfig.base.json` and `/home/hangoma/plugtechzm/packages/shared/src` domain files. | Yes | 2026-08-03 |
| TASK-003 | Delete Version 1 root single-page files `/home/hangoma/plugtechzm/index.html`, `/home/hangoma/plugtechzm/styles.css`, and `/home/hangoma/plugtechzm/script.js`. | Yes | 2026-08-03 |

### Implementation Phase 2

- **GOAL-002**: Implement the separated Next.js user interfaces.

| Task | Description | Completed | Date |
|------|-------------|-----------|------|
| TASK-004 | Add `/home/hangoma/plugtechzm/apps/web/src/app/page.tsx` customer storefront route using shared catalog data. | Yes | 2026-08-03 |
| TASK-005 | Add `/home/hangoma/plugtechzm/apps/web/src/app/admin/page.tsx` admin dashboard route using separate admin components. | Yes | 2026-08-03 |
| TASK-006 | Add `/home/hangoma/plugtechzm/apps/web/src/app/products/[id]/page.tsx` server-rendered product detail route. | Yes | 2026-08-03 |
| TASK-007 | Add modular CSS files under `/home/hangoma/plugtechzm/apps/web/src/components` and route folders. | Yes | 2026-08-03 |

### Implementation Phase 3

- **GOAL-003**: Implement the API and persistence contract.

| Task | Description | Completed | Date |
|------|-------------|-----------|------|
| TASK-008 | Add NestJS API bootstrap, app module, Swagger setup, CORS, validation pipe, and global `/api/v1` prefix. | Yes | 2026-08-03 |
| TASK-009 | Add NestJS modules for auth, catalog, inventory, orders, layby, notifications, audit, and health. | Yes | 2026-08-03 |
| TASK-010 | Add `/home/hangoma/plugtechzm/prisma/schema.prisma` and `/home/hangoma/plugtechzm/prisma/seed.ts` for PostgreSQL-backed future persistence. | Yes | 2026-08-03 |

### Implementation Phase 4

- **GOAL-004**: Add deployment and verification scaffolding.

| Task | Description | Completed | Date |
|------|-------------|-----------|------|
| TASK-011 | Add web and API Dockerfiles plus `/home/hangoma/plugtechzm/docker-compose.yml`. | Yes | 2026-08-03 |
| TASK-012 | Add `/home/hangoma/plugtechzm/tests/platform-structure.test.mjs` static regression tests for route separation, modular styling, WhatsApp number, API modules, and Prisma models. | Yes | 2026-08-03 |
| TASK-013 | Update `/home/hangoma/plugtechzm/README.md` and environment template for Version 2. | Yes | 2026-08-03 |

## 3. Alternatives

- **ALT-001**: Keep customer and admin workflows on the Version 1 page; rejected because it mixes public and business surfaces.
- **ALT-002**: Build only a Next.js frontend without an API; rejected because Version 2 requires NestJS, Prisma, and operational workflows.
- **ALT-003**: Use one global CSS file; rejected because the user explicitly requested modular styling.

## 4. Dependencies

- **DEP-001**: Next.js, React, and React DOM for `apps/web`.
- **DEP-002**: NestJS, Swagger, validation packages, JWT, and Prisma client for `apps/api`.
- **DEP-003**: PostgreSQL for production persistence.
- **DEP-004**: Redis for future queues, reservation locks, notification jobs, and rate limiting.
- **DEP-005**: Node.js 20 or newer.

## 5. Files

- **FILE-001**: `/home/hangoma/plugtechzm/apps/web` customer and admin Next.js application.
- **FILE-002**: `/home/hangoma/plugtechzm/apps/api` NestJS API application.
- **FILE-003**: `/home/hangoma/plugtechzm/packages/shared` shared domain types and seed data.
- **FILE-004**: `/home/hangoma/plugtechzm/packages/config` shared TypeScript configuration.
- **FILE-005**: `/home/hangoma/plugtechzm/prisma/schema.prisma` PostgreSQL schema.
- **FILE-006**: `/home/hangoma/plugtechzm/prisma/seed.ts` seed script.
- **FILE-007**: `/home/hangoma/plugtechzm/docker-compose.yml` local service orchestration.
- **FILE-008**: `/home/hangoma/plugtechzm/tests/platform-structure.test.mjs` structural regression tests.

## 6. Testing

- **TEST-001**: Run `npm test` to verify app separation, modular styling, WhatsApp number updates, API modules, and Prisma models.
- **TEST-002**: Run `npm run typecheck` after dependency installation.
- **TEST-003**: Run `npm run build --workspace @plugtechzm/web` after dependency installation.
- **TEST-004**: Run `npm run start:dev --workspace @plugtechzm/api` and request `/api/v1/health` after dependency installation.
- **TEST-005**: Run `docker compose up -d --build` and confirm storefront `/`, admin `/admin`, API health, Swagger, catalog, and branch inventory endpoints respond.

## 7. Risks & Assumptions

- **RISK-001**: The API currently returns shared seed data until PostgreSQL migrations are applied and repositories are connected.
- **RISK-002**: Demo authentication is disabled by default, so production admin protection still requires real user persistence and password hashing.
- **ASSUMPTION-001**: The provided logo file remains zero bytes, so the platform continues using a generated `PT` brand mark.
- **ASSUMPTION-002**: WhatsApp ordering remains the primary order entry channel while online payments are implemented later.

## 8. Related Specifications / Further Reading

- `/home/hangoma/plugtechzm/README.md`
- `/home/hangoma/plugtechzm/docs/adr/0002-version2-modular-platform.md`
- `/home/hangoma/plugtechzm/prisma/schema.prisma`
