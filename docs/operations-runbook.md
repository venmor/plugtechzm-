# Operations Runbook

## Local verification

```bash
npm install
npm run prisma:generate
npm test
npm run typecheck
```

## Local services

```bash
npm run dev:web
npm run dev:api
```

Open:

- Customer storefront: `http://127.0.0.1:3000/`
- Management admin: `http://127.0.0.1:3000/admin`
- API health: `http://127.0.0.1:4000/api/v1/health`
- API documentation: `http://127.0.0.1:4000/api/docs`

## Docker Compose

```bash
docker compose up --build
```

Services:

- `postgres`: PostgreSQL database.
- `redis`: Reservation, queue, and rate-limit foundation, published on host port 6380.
- `api`: NestJS API on port 4000.
- `web`: Next.js app published on host port 3100.

Open:

- Customer storefront: `http://127.0.0.1:3100/`
- Management admin: `http://127.0.0.1:3100/admin`
- API health: `http://127.0.0.1:4000/api/v1/health`
- API documentation: `http://127.0.0.1:4000/api/docs`

## Release checklist

- Run `npm test`.
- Run `npm run typecheck`.
- Run `npm run build --workspace @plugtechzm/web`.
- Confirm `/`, `/admin`, and `/products/[id]` render.
- Confirm `/api/v1/health` returns `status: ok`.
- Confirm `/api/v1/settings/public` returns public brand/contact settings.
- Confirm `/api/v1/admin/settings/management` can save management settings from `/admin#settings`.
- Confirm Swagger is reachable at `/api/docs`.
- Confirm public customer pages show WhatsApp buttons without printing raw phone numbers.
- Replace remote demo images with owned product photography.
- Configure real `DATABASE_URL`, `REDIS_URL`, JWT secrets, and staff users before enabling admin authentication.

## Incident response

1. Identify whether the incident affects availability, catalog accuracy, customer data, orders, layby, inventory, or payments.
2. Disable affected admin write paths if inventory, pricing, order, or layby integrity is at risk.
3. Preserve application logs, API logs, database logs, and deployment artifacts.
4. Communicate confirmed customer impact through WhatsApp, email, and site notices.
5. Restore from verified backups only after root cause is understood.

## Backup strategy

- PostgreSQL point-in-time recovery with daily full backups and 15-minute WAL archiving.
- Object storage versioning for product images and invoices.
- Quarterly restore drills into a non-production environment.
- Separate retention policies for audit logs, invoices, customer records, and analytics events.
