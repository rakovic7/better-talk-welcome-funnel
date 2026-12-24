CREATE TABLE public.access_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  source text NOT NULL DEFAULT 'sales-page',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX access_requests_created_at_idx ON public.access_requests (created_at DESC);
GRANT ALL ON public.access_requests TO service_role;
ALTER TABLE public.access_requests ENABLE ROW LEVEL SECURITY;