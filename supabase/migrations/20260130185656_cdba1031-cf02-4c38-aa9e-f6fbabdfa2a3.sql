-- Fix: Restrict appointments SELECT to admin-only (prevent customer data exposure to any authenticated user)
DROP POLICY IF EXISTS "Authenticated users can view appointments" ON public.appointments;

CREATE POLICY "Admins can view appointments"
ON public.appointments
FOR SELECT
TO authenticated
USING (has_role(auth.uid(), 'admin'));