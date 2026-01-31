-- Add permissive SELECT policy for authenticated users to view their own appointments by email
CREATE POLICY "Users can view their own appointments by email"
ON public.appointments
FOR SELECT
TO authenticated
USING (email = (SELECT email FROM auth.users WHERE id = auth.uid()));