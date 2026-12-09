ALTER TABLE public.event_signups ADD COLUMN IF NOT EXISTS marketing_consent boolean NOT NULL DEFAULT false;
