# Google Truck Route

Production-ready Next.js App Router website for trucking education, consultation bookings, TVC support, donations, newsletter consent, and social channel growth.

## Configuration

Copy `.env.example` to `.env.local` and fill in service values. Keep secrets out of source control.

Key services:
- Supabase for database, authentication, and storage.
- Resend for contact, consultation, and newsletter emails.
- Stripe for one-time donation checkout.
- Calendly for consultation scheduling.
- PostHog for consent-gated analytics.

## Development

```bash
npm install
npm run dev
```

## Maintenance

- Keep legal pages reviewed before launch.
- Run `npm run build` before deployment.
- Review `setup.txt` when configuring external dashboards.
- Update `supabase/schema.sql` when database requirements change.

## Troubleshooting

- Forms validate locally but require Resend or Supabase env vars for production delivery/storage.
- Stripe checkout returns a setup message until `STRIPE_SECRET_KEY` is configured.
- Calendly embed shows a setup message until `NEXT_PUBLIC_CALENDLY_URL` is configured.
