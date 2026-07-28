-- ==========================================================
-- Migration: 202607230002_roles_profiles.sql
-- Description: Roles, Permissions and Profiles
-- Project: Google Truck Route Platform
-- ==========================================================

BEGIN;

------------------------------------------------------------
-- Roles
------------------------------------------------------------

CREATE TABLE public.roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    name TEXT NOT NULL UNIQUE,
    description TEXT,

    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

------------------------------------------------------------
-- Permissions
------------------------------------------------------------

CREATE TABLE public.permissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    name TEXT NOT NULL UNIQUE,
    description TEXT,

    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now())
);

------------------------------------------------------------
-- Role Permissions (Many-to-Many)
------------------------------------------------------------

CREATE TABLE public.role_permissions (

    role_id UUID NOT NULL,
    permission_id UUID NOT NULL,

    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc', now()),

    PRIMARY KEY (role_id, permission_id),

    CONSTRAINT fk_role_permissions_role
        FOREIGN KEY (role_id)
        REFERENCES public.roles(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_role_permissions_permission
        FOREIGN KEY (permission_id)
        REFERENCES public.permissions(id)
        ON DELETE CASCADE
);

------------------------------------------------------------
-- Profiles
------------------------------------------------------------

CREATE TABLE public.profiles (

    id UUID PRIMARY KEY
        REFERENCES auth.users(id)
        ON DELETE CASCADE,

    role_id UUID NOT NULL,

    full_name TEXT NOT NULL,

    email CITEXT NOT NULL UNIQUE,

    avatar_url TEXT,

    phone TEXT,

    job_title TEXT,

    bio TEXT,

    is_active BOOLEAN NOT NULL DEFAULT TRUE,

    last_login_at TIMESTAMPTZ,

    created_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now()),

    updated_at TIMESTAMPTZ NOT NULL
        DEFAULT timezone('utc', now()),

    CONSTRAINT fk_profiles_role
        FOREIGN KEY (role_id)
        REFERENCES public.roles(id)
        ON DELETE RESTRICT
);

------------------------------------------------------------
-- Trigger
------------------------------------------------------------

CREATE TRIGGER trg_profiles_updated_at
BEFORE UPDATE
ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

------------------------------------------------------------
-- Useful Indexes
------------------------------------------------------------

CREATE INDEX idx_profiles_role
ON public.profiles(role_id);

CREATE INDEX idx_profiles_active
ON public.profiles(is_active);

CREATE INDEX idx_profiles_email
ON public.profiles(email);

COMMIT;