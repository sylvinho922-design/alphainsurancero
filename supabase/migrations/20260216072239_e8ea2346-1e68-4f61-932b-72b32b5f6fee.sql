
-- Unified leads table for all lead sources
CREATE TABLE public.leads (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  ref_code TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('contact', 'rca-foto', 'daune', 'whatsapp')),
  source TEXT NOT NULL DEFAULT 'web' CHECK (source IN ('web', 'whatsapp', 'email', 'phone')),
  status TEXT NOT NULL DEFAULT 'nou' CHECK (status IN ('nou', 'in_lucru', 'oferta_trimisa', 'finalizat', 'anulat')),
  
  -- Contact info
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  
  -- Lead details
  service TEXT,
  preferred_date DATE,
  preferred_time TEXT,
  message TEXT,
  
  -- Document tracking (URLs only, no binary data)
  has_attachments BOOLEAN NOT NULL DEFAULT false,
  attachment_count INTEGER NOT NULL DEFAULT 0,
  
  -- Admin notes
  admin_notes TEXT,
  assigned_to UUID REFERENCES auth.users(id),
  
  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Only admins can view leads
CREATE POLICY "Admins can view all leads"
ON public.leads FOR SELECT
USING (public.has_role(auth.uid(), 'admin'::app_role));

-- Anyone can insert leads (public forms)
CREATE POLICY "Anyone can submit leads"
ON public.leads FOR INSERT
WITH CHECK (
  length(btrim(name)) >= 2 AND
  length(btrim(phone)) >= 9
);

-- Only admins can update leads
CREATE POLICY "Admins can update leads"
ON public.leads FOR UPDATE
USING (public.has_role(auth.uid(), 'admin'::app_role));

-- Only admins can delete leads
CREATE POLICY "Admins can delete leads"
ON public.leads FOR DELETE
USING (public.has_role(auth.uid(), 'admin'::app_role));

-- Auto-update updated_at
CREATE TRIGGER update_leads_updated_at
BEFORE UPDATE ON public.leads
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Index for common queries
CREATE INDEX idx_leads_status ON public.leads(status);
CREATE INDEX idx_leads_type ON public.leads(type);
CREATE INDEX idx_leads_created_at ON public.leads(created_at DESC);
CREATE INDEX idx_leads_ref_code ON public.leads(ref_code);
