# Deployment

## Purpose

Deploy the website to Vercel with Cloudflare in front of the custom domain.

## Configuration

1. Add all values from `.env.example` to Vercel Environment Variables.
2. Set `NEXT_PUBLIC_SITE_URL` to the production URL.
3. Add the domain to Vercel.
4. Add Cloudflare DNS records from Vercel.
5. Set Cloudflare SSL/TLS to Full (strict).

## Webhooks

- Stripe webhook URL: `https://your-domain.com/api/stripe/webhook`
- Stripe event: `checkout.session.completed`
- Store the signing secret in `STRIPE_WEBHOOK_SECRET`.

## Maintenance

Deploy previews should be used for UI and SEO checks. Production deploys should happen only after `npm run build` passes.

## Troubleshooting

- A 403 on POST requests usually means the `NEXT_PUBLIC_SITE_URL` origin does not match the deployed domain.
- A Stripe webhook 400 usually means the wrong signing secret is configured.
- A Calendly blank embed usually means CSP or the Calendly URL is wrong.
