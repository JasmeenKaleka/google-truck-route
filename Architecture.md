# Architecture

## Purpose

The app is a Next.js App Router site with server API routes for sensitive integrations and client components for interactive UX.

## Structure

- `app/` contains routes, metadata, API handlers, SEO files, and legal pages.
- `components/` contains reusable UI sections and client forms.
- `lib/` contains shared content, validation, environment helpers, security helpers, and Supabase server access.
- `supabase/schema.sql` contains database tables, storage buckets, and RLS policies.

## Integration Boundaries

- Browser code only reads `NEXT_PUBLIC_*` values.
- Server routes use Resend, Stripe, and the Supabase service role key.
- PostHog initializes only after analytics consent.
- Calendly uses a public event URL and supports embed plus popup.

## Maintenance

Keep API routes thin: validate input, rate limit, call external service, return minimal JSON. Add durable queues only if traffic or delivery reliability requires it.

## Troubleshooting

If a route works locally but fails in production, check Vercel environment variables, dashboard domain verification, and Cloudflare caching/rate limiting rules.
