-- Drop the existing RESTRICTIVE SELECT policy
DROP POLICY IF EXISTS "Admins can view appointments" ON public.appointments;

-- Create a new PERMISSIVE SELECT policy for admins only
CREATE POLICY "Only admins can view appointments" 
ON public.appointments 
FOR SELECT 
TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));