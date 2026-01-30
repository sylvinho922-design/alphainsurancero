-- Tighten permissive INSERT policy (avoid WITH CHECK (true)) while keeping the public appointment form functional
DROP POLICY IF EXISTS "Anyone can submit appointments" ON public.appointments;

CREATE POLICY "Anyone can submit appointments"
ON public.appointments
FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(btrim(name)) > 0
  AND length(btrim(email)) > 0
  AND length(btrim(phone)) > 0
  AND service IN (
    'Asigurare RCA',
    'Asigurare CASCO',
    'Carte Verde',
    'Asistență Rutieră',
    'Consultanță Generală',
    'Altele'
  )
  AND (message IS NULL OR length(message) <= 1000)
);