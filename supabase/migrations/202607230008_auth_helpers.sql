BEGIN;

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = pg_catalog, public
AS $$
    SELECT EXISTS (
        SELECT 1
        FROM public.profiles p
        INNER JOIN public.roles r
            ON r.id = p.role_id
        WHERE auth.uid() IS NOT NULL
          AND p.id = auth.uid()
          AND p.is_active = TRUE
          AND r.name IN (
              'Super Admin',
              'Admin'
          )
    );
$$;

COMMENT ON FUNCTION public.is_admin() IS
'Returns TRUE when the currently authenticated user is an active administrator.';

COMMIT;