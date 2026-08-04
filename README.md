# PlugTechZM Platform

Version 4 is a branded modular commerce platform for PlugTechZM. It keeps the customer storefront public and human-friendly, keeps business management inside `/admin`, and adds configurable management settings so contact and brand information can be updated without editing code.

## Applications

- `apps/web`: Next.js App Router customer storefront, product pages, customer buying guide, and separate `/admin` management dashboard.
- `apps/api`: NestJS API with modules for auth, catalog, inventory, orders, layby, notifications, audit logs, management settings, health, Swagger, and Prisma access.

## Packages

- `packages/shared`: Domain types, catalog seed data, condition labels, branch definitions, roles, permissions, order samples, management defaults, and WhatsApp helpers.
- `packages/config`: Shared TypeScript configuration.

## Infrastructure

- `prisma/schema.prisma`: PostgreSQL persistence model.
- `prisma/seed.ts`: Seed path using shared business data.
- `docker-compose.yml`: PostgreSQL, Redis, API, and web services.
- `.github/workflows/platform-ci.yml`: Locked install, Prisma generation, unit tests, typecheck, production build, Playwright browser tests, dependency audit, and API/web Docker image builds.
- `.github/workflows/production-deploy.yml`: Production deploy hook workflow that runs after `main` passes CI or through manual dispatch.
- `.github/dependabot.yml`: Weekly npm and GitHub Actions dependency update PRs.

## Public Contact

Customer pages render WhatsApp as a button with an icon instead of printing the phone number. Default management contact uses `charleshangoma7@gmail.com`, and `/admin#settings` can update public brand/contact settings through the API.

## Local development

```bash
npm install
npm run prisma:generate
npm run dev:web
npm run dev:api
```

Open:

- Customer storefront: `http://127.0.0.1:3000/`
- Management admin: `http://127.0.0.1:3000/admin`
- API: `http://127.0.0.1:4000/api/v1/health`
- Swagger: `http://127.0.0.1:4000/api/docs`

## Docker Compose

```bash
docker compose up --build
```

Open:

- Customer storefront: `http://127.0.0.1:3100/`
- Management admin: `http://127.0.0.1:3100/admin`
- API: `http://127.0.0.1:4000/api/v1/health`
- Swagger: `http://127.0.0.1:4000/api/docs`

The compose stack publishes Redis on host port `6380` to avoid clashing with another local Redis instance while containers still use `redis:6379` internally.

## Verification

```bash
npm ci --include-workspace-root
npm run prisma:generate
npm test
npm run typecheck
npm run build
npx playwright install chromium
npm run test:e2e
npm audit --audit-level=high
docker build -f apps/api/Dockerfile -t plugtechzm-api:ci .
docker build -f apps/web/Dockerfile -t plugtechzm-web:ci .
```

Pull requests should use the checklist in `.github/pull_request_template.md`. The CI pipeline must stay green before merging code into `main`.

## Structure

```text
apps/
|-- api/
|-- web/
packages/
|-- config/
|-- shared/
prisma/
|-- schema.prisma
|-- seed.ts
docs/
plan/
tests/
```

## Production notes

The API uses shared seed catalog data while PostgreSQL-backed repositories continue to be wired in. Management settings are API-backed and can persist in PostgreSQL when the compose database is available. Production admin access still needs real authentication guards before public deployment.

Production deployment is intentionally hook-based until the hosting target is final. Add a `PRODUCTION_DEPLOY_HOOK` repository secret when a deployment platform is ready; otherwise the deploy workflow records a notice and skips deployment after CI passes.
