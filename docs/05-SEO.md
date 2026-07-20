# SEO

## Purpose

Support public indexing with complete metadata and machine-readable discovery files.

## Included

- Root metadata with OpenGraph and Twitter Cards.
- Canonical metadata through `metadataBase`.
- Structured data for the organization in `app/layout.tsx`.
- `app/sitemap.ts`.
- `app/robots.ts`.
- `app/manifest.ts`.
- Generated app icons.
- RSS-ready route at `/rss.xml`.
- AI discovery policy at `/llms.txt`.

## Maintenance

Update `NEXT_PUBLIC_SITE_URL` for each environment. Add real article routes to sitemap and RSS when a CMS or blog detail pages are introduced.

## Troubleshooting

Use production URLs when testing social previews. Preview deployments should not be treated as canonical production URLs.
