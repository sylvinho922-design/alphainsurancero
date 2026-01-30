-- Create a trigger function to validate appointment data
CREATE OR REPLACE FUNCTION public.validate_appointment()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  -- Validate name length (2-100 characters)
  IF length(NEW.name) < 2 OR length(NEW.name) > 100 THEN
    RAISE EXCEPTION 'Name must be between 2 and 100 characters';
  END IF;
  
  -- Validate email format
  IF NEW.email !~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$' THEN
    RAISE EXCEPTION 'Invalid email format';
  END IF;
  
  -- Validate email length
  IF length(NEW.email) > 255 THEN
    RAISE EXCEPTION 'Email must be less than 255 characters';
  END IF;
  
  -- Validate phone length (9-20 characters)
  IF length(NEW.phone) < 9 OR length(NEW.phone) > 20 THEN
    RAISE EXCEPTION 'Phone must be between 9 and 20 characters';
  END IF;
  
  -- Validate message length (optional, max 1000)
  IF NEW.message IS NOT NULL AND length(NEW.message) > 1000 THEN
    RAISE EXCEPTION 'Message must be less than 1000 characters';
  END IF;
  
  -- Validate service is in allowed list
  IF NEW.service NOT IN ('Asigurare RCA', 'Asigurare CASCO', 'Carte Verde', 'Asistență Rutieră', 'Consultanță Generală', 'Altele') THEN
    RAISE EXCEPTION 'Invalid service type';
  END IF;
  
  RETURN NEW;
END;
$$;

-- Create trigger to validate on insert and update
CREATE TRIGGER validate_appointment_trigger
BEFORE INSERT OR UPDATE ON public.appointments
FOR EACH ROW
EXECUTE FUNCTION public.validate_appointment();