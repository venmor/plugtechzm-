# Security Checklist

## Implemented in Version 2 foundation

- Customer storefront and business admin are separated at route level.
- Demo auth in the NestJS API is disabled by default.
- API write endpoints use DTO validation and a global validation pipe.
- Swagger documents bearer authentication requirements for protected workflows.
- Shared RBAC role and permission definitions are centralized in `packages/shared`.
- Prisma schema includes role, permission, audit log, user, inventory, order, and layby models.
- No secrets are committed to the repository.

## Required before live transactions

- Enforce HTTPS at the hosting layer.
- Connect admin login to persisted users and hashed passwords.
- Hash passwords with Argon2id or bcrypt using strong cost settings.
- Add refresh-token rotation and session revocation.
- Add route guards and permission guards to every protected API write endpoint.
- Add CSRF protection for cookie-authenticated admin writes.
- Add API rate limiting and abuse detection with Redis.
- Validate and sanitize all uploaded product media.
- Encrypt sensitive customer, payment, and supplier fields where appropriate.
- Add immutable audit logs for inventory, order, layby, and permission changes.
- Configure secret management outside source control.
- Add backup, restore, and disaster recovery drills.
- Run OWASP Top 10 review before production launch.
