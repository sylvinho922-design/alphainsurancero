-- Remove the user appointments RLS policy since we're removing authentication
DROP POLICY IF EXISTS "Users can view their own appointments by email" ON public.appointments;