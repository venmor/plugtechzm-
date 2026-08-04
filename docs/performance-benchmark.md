# Performance Benchmark

## Current target

- Lighthouse Performance greater than 95.
- Lighthouse Accessibility greater than 95.
- Lighthouse SEO greater than 95.
- Lighthouse Best Practices greater than 95.

## Version 2 implementation choices

- Next.js App Router with server-rendered route shells.
- Next Image optimization for product photos.
- CSS modules by feature to reduce styling coupling.
- Shared data package to avoid duplicate payload definitions.
- No third-party analytics scripts or tracking pixels.

## Required before production

- Run Lighthouse on `/`, `/products/[id]`, and `/admin`.
- Replace remote demo images with optimized owned product photography.
- Add CDN cache headers for image and static asset delivery.
- Add performance budgets in CI.
- Add real user monitoring through OpenTelemetry or a managed observability provider.
