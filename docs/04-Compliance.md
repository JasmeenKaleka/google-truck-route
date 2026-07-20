# Compliance

## Purpose

Provide a Canadian privacy and consent baseline for production review.

## PIPEDA

The architecture supports data minimization, consent capture, access requests, correction requests, deletion requests, and retention review. Final policy language must be reviewed by counsel.

## CASL

Newsletter signup requires explicit consent. Store consent source and timestamp in Supabase. Add unsubscribe handling before sending recurring newsletters.

## Cookies

The banner supports Accept, Reject, and Customize. Analytics starts only after consent.

## Donations

Stripe handles payment information. Add tax receipt wording only after professional review.

## Maintenance

Review legal pages, consent text, retention periods, and subprocessors before launch and whenever vendors change.

## Troubleshooting

If a user requests deletion, remove or anonymize records in Supabase and review third-party vendor dashboards for related data.
