-- ==========================================================
-- Migration: 202607230005_business.sql
-- Part 1 - Newsletter & Consultation Requests
-- ==========================================================

BEGIN;

------------------------------------------------------------
-- Consultation Status ENUM
------------------------------------------------------------

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM pg_type
        WHERE typname = 'consultation_status'
    ) THEN

        CREATE TYPE consultation_status AS ENUM (
            'New',
            'Contacted',
            'Scheduled',
            'Completed',
            'Cancelled'
        );

    END IF;
END $$;

------------------------------------------------------------
-- Newsletter Subscribers
------------------------------------------------------------

CREATE TABLE public.newsletter_subscribers (

    id UUID PRIMARY KEY
        DEFAULT gen_random_uuid(),

    email CITEXT NOT NULL
        UNIQUE,

    is_active BOOLEAN NOT NULL
        DEFAULT TRUE,

    subscribed_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now()),

    unsubscribed_at TIMESTAMPTZ,

    created_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now()),

    updated_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now())
);

------------------------------------------------------------
-- Consultation Requests
------------------------------------------------------------

CREATE TABLE public.consultation_requests (

    id UUID PRIMARY KEY
        DEFAULT gen_random_uuid(),

    full_name TEXT NOT NULL,

    email CITEXT NOT NULL,

    phone TEXT,

    company TEXT,

    message TEXT,

    status consultation_status NOT NULL
        DEFAULT 'New',

    created_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now()),

    updated_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now())
);

------------------------------------------------------------
-- Triggers
------------------------------------------------------------

CREATE TRIGGER trg_newsletter_subscribers_updated_at
BEFORE UPDATE
ON public.newsletter_subscribers
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER trg_consultation_requests_updated_at
BEFORE UPDATE
ON public.consultation_requests
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

------------------------------------------------------------
-- Newsletter Indexes
------------------------------------------------------------

CREATE INDEX idx_newsletter_email
ON public.newsletter_subscribers(email);

CREATE INDEX idx_newsletter_active
ON public.newsletter_subscribers(is_active);

------------------------------------------------------------
-- Consultation Indexes
------------------------------------------------------------

CREATE INDEX idx_consultation_email
ON public.consultation_requests(email);

CREATE INDEX idx_consultation_status
ON public.consultation_requests(status);

CREATE INDEX idx_consultation_created_at
ON public.consultation_requests(created_at DESC);

-- Continue with Part 2 (Contact Messages & Affiliate Links)
-- Do NOT add COMMIT here.

-- ==========================================================
-- Part 2 - Contact Messages & Affiliate Links
-- ==========================================================

------------------------------------------------------------
-- Message Status ENUM
------------------------------------------------------------

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM pg_type
        WHERE typname = 'message_status'
    ) THEN

        CREATE TYPE message_status AS ENUM (
            'New',
            'Read',
            'Replied',
            'Closed'
        );

    END IF;
END $$;

------------------------------------------------------------
-- Contact Messages
------------------------------------------------------------

CREATE TABLE public.contact_messages (

    id UUID PRIMARY KEY
        DEFAULT gen_random_uuid(),

    full_name TEXT NOT NULL,

    email CITEXT NOT NULL,

    subject TEXT NOT NULL,

    message TEXT NOT NULL,

    status message_status NOT NULL
        DEFAULT 'New',

    ip_address INET,

    user_agent TEXT,

    created_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now()),

    updated_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now())
);

------------------------------------------------------------
-- Affiliate Links
------------------------------------------------------------

CREATE TABLE public.affiliate_links (

    id UUID PRIMARY KEY
        DEFAULT gen_random_uuid(),

    title TEXT NOT NULL,

    description TEXT,

    partner_name TEXT NOT NULL,

    affiliate_url TEXT NOT NULL,

    image_url TEXT,

    display_order INTEGER NOT NULL
        DEFAULT 0,

    click_count INTEGER NOT NULL
        DEFAULT 0
        CHECK (click_count >= 0),

    is_active BOOLEAN NOT NULL
        DEFAULT TRUE,

    created_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now()),

    updated_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now()),

    deleted_at TIMESTAMPTZ
);

------------------------------------------------------------
-- Triggers
------------------------------------------------------------

CREATE TRIGGER trg_contact_messages_updated_at
BEFORE UPDATE
ON public.contact_messages
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER trg_affiliate_links_updated_at
BEFORE UPDATE
ON public.affiliate_links
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

------------------------------------------------------------
-- Contact Message Indexes
------------------------------------------------------------

CREATE INDEX idx_contact_messages_email
ON public.contact_messages(email);

CREATE INDEX idx_contact_messages_status
ON public.contact_messages(status);

CREATE INDEX idx_contact_messages_created_at
ON public.contact_messages(created_at DESC);

------------------------------------------------------------
-- Affiliate Link Indexes
------------------------------------------------------------

CREATE INDEX idx_affiliate_partner
ON public.affiliate_links(partner_name);

CREATE INDEX idx_affiliate_active
ON public.affiliate_links(is_active);

CREATE INDEX idx_affiliate_display_order
ON public.affiliate_links(display_order);

CREATE INDEX idx_affiliate_click_count
ON public.affiliate_links(click_count DESC);

------------------------------------------------------------
-- Full-Text Search
------------------------------------------------------------

CREATE INDEX idx_affiliate_search
ON public.affiliate_links
USING GIN (
    to_tsvector(
        'english',
        coalesce(title, '') || ' ' ||
        coalesce(description, '') || ' ' ||
        coalesce(partner_name, '')
    )
);

-- Continue with Part 3 (Donations)
-- Do NOT add COMMIT here.

-- ==========================================================
-- Part 3 - Donations
-- ==========================================================

------------------------------------------------------------
-- Payment Status ENUM
------------------------------------------------------------

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1
        FROM pg_type
        WHERE typname = 'payment_status'
    ) THEN

        CREATE TYPE payment_status AS ENUM (
            'Pending',
            'Paid',
            'Failed',
            'Refunded'
        );

    END IF;
END $$;

------------------------------------------------------------
-- Donations
------------------------------------------------------------

CREATE TABLE public.donations (

    id UUID PRIMARY KEY
        DEFAULT gen_random_uuid(),

    donor_name TEXT,

    email CITEXT,

    amount NUMERIC(10,2) NOT NULL
        CHECK (amount > 0),

    currency CHAR(3) NOT NULL
        DEFAULT 'USD',

    payment_provider TEXT NOT NULL,

    payment_status payment_status NOT NULL
        DEFAULT 'Pending',

    transaction_reference TEXT NOT NULL
        UNIQUE,

    payment_intent_id TEXT
        UNIQUE,

    payment_method TEXT,

    donated_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now()),

    created_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now()),

    updated_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now())
);

------------------------------------------------------------
-- Trigger
------------------------------------------------------------

CREATE TRIGGER trg_donations_updated_at
BEFORE UPDATE
ON public.donations
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

------------------------------------------------------------
-- Indexes
------------------------------------------------------------

CREATE INDEX idx_donations_email
ON public.donations(email);

CREATE INDEX idx_donations_status
ON public.donations(payment_status);

CREATE INDEX idx_donations_provider
ON public.donations(payment_provider);

CREATE INDEX idx_donations_date
ON public.donations(donated_at DESC);

CREATE INDEX idx_donations_amount
ON public.donations(amount DESC);

------------------------------------------------------------
-- Comments
------------------------------------------------------------

COMMENT ON TABLE public.donations IS
'Stores donation transactions received through payment providers.';

COMMENT ON COLUMN public.donations.transaction_reference IS
'Unique reference returned by the payment gateway.';

COMMENT ON COLUMN public.donations.payment_intent_id IS
'External payment intent identifier (e.g. Stripe Payment Intent ID).';

------------------------------------------------------------
-- End of Migration
------------------------------------------------------------

COMMIT;