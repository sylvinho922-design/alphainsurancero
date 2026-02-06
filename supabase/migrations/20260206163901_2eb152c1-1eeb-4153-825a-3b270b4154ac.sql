-- Drop the overly permissive policy on rate_limits table
-- The check_rate_limit() SECURITY DEFINER function bypasses RLS already,
-- and the service_role also bypasses RLS by default in Supabase.
-- This policy is redundant and flagged as overly permissive.
DROP POLICY IF EXISTS "Service role can manage rate limits" ON public.rate_limits;

-- RLS remains enabled with no policies = deny all direct access
-- Only the SECURITY DEFINER function (check_rate_limit) can access this table