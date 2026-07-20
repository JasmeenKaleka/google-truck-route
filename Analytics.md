# Analytics

## Purpose

Track useful product events while respecting cookie consent and Canadian privacy expectations.

## Events

- Page views.
- CTA clicks.
- Donation clicks.
- Consultation booking clicks.
- Contact submissions.
- WhatsApp clicks.
- External link clicks.

## Configuration

Set `NEXT_PUBLIC_POSTHOG_KEY` and `NEXT_PUBLIC_POSTHOG_HOST`. Analytics does not initialize until a visitor accepts analytics cookies in the cookie banner.

## Maintenance

Use `data-analytics` and `data-analytics-label` attributes for important links and buttons. Avoid sending personal information in event properties.

## Troubleshooting

If no events appear, confirm consent was accepted, the key and host are set, and ad blockers are not blocking the analytics request.
