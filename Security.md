# Security

## Purpose

Document the website security posture and operational controls.

## Controls

- Content Security Policy and browser hardening headers in `next.config.ts`.
- Same-origin checks for JSON POST API routes.
- Basic in-memory rate limiting for forms and donation checkout.
- Zod validation on server-side inputs.
- Supabase service role key is used only in server routes.
- Supabase tables use RLS policies in `supabase/schema.sql`.
- Stripe webhook signatures are verified before donation records are stored.
- Cookie consent gates analytics.

## Maintenance

Move rate limiting to Cloudflare or Upstash for high traffic. Review CSP whenever new third-party scripts, frames, or APIs are added.

## Troubleshooting

- Check browser console CSP messages after adding vendors.
- Verify no secret appears in built client bundles or committed files.
- Run `npm audit` regularly and evaluate framework advisories before forcing upgrades.
