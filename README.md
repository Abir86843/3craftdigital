# 3Craft Digital Website

## Performance and media strategy

- Uses Next.js App Router and built-in `next/image` for responsive image loading.
- Configures modern formats (`AVIF`, `WebP`) and compression in `next.config.mjs`.
- Avoids heavy UI libraries to keep JavaScript bundles lean and improve Lighthouse scores.
- Uses static SVG illustration placeholder for low transfer size and fast Largest Contentful Paint.

## Consent-aware analytics

- Google Analytics and Meta Pixel load only when user grants cookie consent via the consent banner.
- Consent status is stored in `localStorage` under `site_consent`.

## Environment variables

- `NEXT_PUBLIC_GA_ID`
- `NEXT_PUBLIC_META_PIXEL_ID`
