---
goal: PlugTechZM Version 4 public branding and management settings implementation plan
version: 4.0
date_created: 2026-08-04
last_updated: 2026-08-04
owner: PlugTechZM Engineering
status: 'Completed'
tags: [feature, branding, settings, storefront, admin, nextjs, nestjs]
---

# Introduction

![Status: Completed](https://img.shields.io/badge/status-Completed-green)

This plan upgrades PlugTechZM Version 4 so the customer storefront uses the supplied brand logo, hides admin/business navigation from public pages, avoids visible raw WhatsApp numbers, explains buying terms in plain language, and provides admin-editable management settings.

## 1. Requirements & Constraints

- **REQ-001**: Copy `/home/hangoma/plugtechzm/plugtech2nd.png` into `/home/hangoma/plugtechzm/apps/web/public/plugtech2nd.png` and use it in public branding.
- **REQ-002**: Remove admin and business-management links from customer header, footer, and sitemap files.
- **REQ-003**: Keep `/admin` as the separate management dashboard with its own admin chrome.
- **REQ-004**: Replace visible customer phone-number text with WhatsApp action buttons that use a WhatsApp-style icon.
- **REQ-005**: Add plain-language customer explanations for layby, IMEI/serial checks, warranty, reserved stock, refurbished stock, branch stock, and condition grades.
- **REQ-006**: Update the default management email to `charleshangoma7@gmail.com`.
- **REQ-007**: Add API-backed management settings for brand name, tagline, domain, support email, WhatsApp local format, WhatsApp link number, and customer promise.
- **SEC-001**: Do not expose admin links in public sitemap or customer navigation.
- **SEC-002**: Keep production admin authentication as a required future hardening step before public deployment.
- **CON-001**: Preserve the existing Next.js, NestJS, Prisma, Redis, and PostgreSQL workspace architecture.
- **GUD-001**: Keep styling modular with component CSS modules.
- **PAT-001**: Use client components only for interactive settings and dynamic contact actions.

## 2. Implementation Steps

### Implementation Phase 1

- GOAL-001: Implement public storefront branding and customer-only chrome.

| Task | Description | Completed | Date |
|------|-------------|-----------|------|
| TASK-001 | Copy `/home/hangoma/plugtechzm/plugtech2nd.png` to `/home/hangoma/plugtechzm/apps/web/public/plugtech2nd.png`. | Yes | 2026-08-04 |
| TASK-002 | Replace customer `SiteHeader` and `SiteFooter` with storefront-only navigation and WhatsApp action buttons. | Yes | 2026-08-04 |
| TASK-003 | Add `/home/hangoma/plugtechzm/apps/web/src/components/customer/CustomerGuide.tsx` and CSS module. | Yes | 2026-08-04 |

### Implementation Phase 2

- GOAL-002: Implement management settings and admin-only chrome.

| Task | Description | Completed | Date |
|------|-------------|-----------|------|
| TASK-004 | Add `SettingsModule`, `SettingsController`, `SettingsService`, and DTO files under `/home/hangoma/plugtechzm/apps/api/src/modules/settings`. | Yes | 2026-08-04 |
| TASK-005 | Add `ManagementSetting` to `/home/hangoma/plugtechzm/prisma/schema.prisma`. | Yes | 2026-08-04 |
| TASK-006 | Add `/home/hangoma/plugtechzm/apps/web/src/components/admin/ManagementSettingsPanel.tsx` and admin chrome components. | Yes | 2026-08-04 |

### Implementation Phase 3

- GOAL-003: Verify, document, and prepare Git repository state.

| Task | Description | Completed | Date |
|------|-------------|-----------|------|
| TASK-007 | Update README, operations runbook, and roadmap for Version 4. | Yes | 2026-08-04 |
| TASK-008 | Run tests, typecheck, production build, Docker compose rebuild, and endpoint smoke checks. | Yes | 2026-08-04 |
| TASK-009 | Initialize Git repository, add remote `git@github.com:venmor/plugtechzm-.git`, and prepare initial commit. | Yes | 2026-08-04 |

## 3. Alternatives

- **ALT-001**: Keep one shared header for public and admin routes; rejected because it leaked admin/business navigation into the customer storefront.
- **ALT-002**: Keep contact information hard-coded in source files; rejected because non-developers need a management UI.
- **ALT-003**: Display the WhatsApp number as text on customer pages; rejected because public pages should present a button-only contact action.

## 4. Dependencies

- **DEP-001**: Next.js App Router for public and admin routes.
- **DEP-002**: NestJS modules and validation for management settings API routes.
- **DEP-003**: Prisma Client and PostgreSQL for persistent management settings when the database is available.
- **DEP-004**: Shared package defaults for build-time fallback settings.

## 5. Files

- **FILE-001**: `/home/hangoma/plugtechzm/apps/web/src/components/shared/SiteHeader.tsx`
- **FILE-002**: `/home/hangoma/plugtechzm/apps/web/src/components/shared/SiteFooter.tsx`
- **FILE-003**: `/home/hangoma/plugtechzm/apps/web/src/components/customer/CustomerGuide.tsx`
- **FILE-004**: `/home/hangoma/plugtechzm/apps/web/src/components/customer/WhatsAppAction.tsx`
- **FILE-005**: `/home/hangoma/plugtechzm/apps/web/src/components/admin/ManagementSettingsPanel.tsx`
- **FILE-006**: `/home/hangoma/plugtechzm/apps/api/src/modules/settings`
- **FILE-007**: `/home/hangoma/plugtechzm/packages/shared/src/brand.ts`
- **FILE-008**: `/home/hangoma/plugtechzm/prisma/schema.prisma`

## 6. Testing

- **TEST-001**: Run `npm test`.
- **TEST-002**: Run `npm run typecheck`.
- **TEST-003**: Run `npm run build`.
- **TEST-004**: Run `docker compose up -d --build`.
- **TEST-005**: Request `/`, `/admin`, `/api/v1/health`, `/api/v1/settings/public`, `/api/v1/admin/settings/management`, `/api/docs`, `/sitemap.xml`, and `/robots.txt`.

## 7. Risks & Assumptions

- **RISK-001**: Admin settings writes are not protected by production authentication guards yet.
- **RISK-002**: Customer WhatsApp buttons still require a `wa.me` number in the hyperlink destination, but the number is not shown as visible text.
- **RISK-003**: Remote GitHub push requires working GitHub SSH authentication on the developer machine.
- **ASSUMPTION-001**: The supplied `/home/hangoma/plugtechzm/plugtech2nd.png` is approved for PlugTechZM public branding.

## 8. Related Specifications / Further Reading

- `/home/hangoma/plugtechzm/README.md`
- `/home/hangoma/plugtechzm/docs/operations-runbook.md`
- `/home/hangoma/plugtechzm/docs/roadmap.md`
