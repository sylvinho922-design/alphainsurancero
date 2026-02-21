
-- Add OCR-extracted fields and file integrity hash to leads table
ALTER TABLE public.leads
  ADD COLUMN IF NOT EXISTS cnp text,
  ADD COLUMN IF NOT EXISTS vin text,
  ADD COLUMN IF NOT EXISTS plate_number text,
  ADD COLUMN IF NOT EXISTS file_hash text,
  ADD COLUMN IF NOT EXISTS user_agent text,
  ADD COLUMN IF NOT EXISTS ip_address text;
