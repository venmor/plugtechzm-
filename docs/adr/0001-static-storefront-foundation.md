# ADR 0001: Static Storefront Foundation

## Status

Accepted

## Context

The repository started as a minimal static placeholder with no package manifest, backend, build tool, database, or usable brand asset. The product brief describes a large e-commerce platform with modular bounded contexts, PWA readiness, SEO, analytics, RBAC, inventory, layby, and future integrations.

## Decision

Build version 1 as a dependency-free static storefront using semantic HTML, CSS, and browser-native ES modules. Keep all editable business content in `src/catalog.js` so catalog, condition, branch, role, analytics, FAQ, and testimonial data can later move behind API endpoints without changing the customer UI structure.

## Consequences

- The app is immediately reviewable and deployable on any static host.
- Smoke tests can run without package installation.
- The implementation demonstrates customer workflows before backend investment.
- Real transaction processing, authentication, RBAC enforcement, inventory locking, payment capture, audit logs, and admin persistence still require backend services.

## Future Migration Path

1. Create a NestJS API with versioned `/api/v1` modules.
2. Move `src/catalog.js` data into PostgreSQL tables managed by Prisma migrations.
3. Add JWT authentication with refresh tokens and RBAC permission checks.
4. Replace localStorage cart, compare, wishlist, and recently viewed state with customer-scoped APIs.
5. Add OpenTelemetry, structured logs, Sentry, and operational dashboards.
