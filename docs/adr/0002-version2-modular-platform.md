# ADR 0002: Version 2 Modular Platform

## Status

Accepted

## Context

Version 1 proved the storefront concept but kept customer shopping, business management, styling, and browser behavior inside a static single-page structure. PlugTechZM now needs separated customer and admin surfaces plus a backend foundation for auth, product management, inventory, orders, layby, notifications, audit logs, and PostgreSQL persistence.

## Decision

Use a workspace layout:

- `apps/web` for the Next.js App Router storefront and `/admin` dashboard.
- `apps/api` for the NestJS API.
- `packages/shared` for shared domain types, seed data, roles, permissions, and WhatsApp helpers.
- `packages/config` for shared TypeScript configuration.
- `prisma` for the PostgreSQL schema and seed entry point.

Customer and admin routes are separated. Styling is split into CSS modules by route and component, with `globals.css` limited to reset rules and design tokens.

## Consequences

- Customer UX and business operations can evolve independently.
- Shared product, branch, condition, and RBAC definitions reduce drift between web and API.
- The platform can run locally with PostgreSQL and Redis through Docker Compose.
- Authentication and repositories still need to be wired to persistent users and database-backed services before production admin access is enabled.
