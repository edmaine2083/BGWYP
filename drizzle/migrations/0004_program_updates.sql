-- Program update sign-ups. Public visitors may insert only.
-- These rows stay separate from donation_notify_list.
CREATE TABLE IF NOT EXISTS public.program_updates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  email text NOT NULL,
  audience text NOT NULL,
  list_name text NOT NULL DEFAULT 'program updates'
);

REVOKE ALL ON public.program_updates FROM anon, authenticated;
GRANT INSERT ON public.program_updates TO anon, authenticated;
GRANT ALL ON public.program_updates TO service_role;

ALTER TABLE public.program_updates ENABLE ROW LEVEL SECURITY;

DO $$ BEGIN
  CREATE POLICY "Public can submit program updates"
    ON public.program_updates
    FOR INSERT
    TO anon, authenticated
    WITH CHECK (list_name = 'program updates');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE POLICY "Admins can read program updates"
    ON public.program_updates
    FOR SELECT
    TO authenticated
    USING ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
