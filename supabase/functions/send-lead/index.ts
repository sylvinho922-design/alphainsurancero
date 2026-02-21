import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.4";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

function escapeHtml(text: string): string {
  const entities: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return text.replace(/[&<>"']/g, c => entities[c] || c);
}

interface LeadRequest {
  type: 'contact' | 'rca-foto' | 'daune';
  refCode: string;
  name: string;
  phone: string;
  email?: string;
  service?: string;
  preferredDate?: string;
  preferredTime?: string;
  message?: string;
  attachments?: { filename: string; content: string }[];
  cnp?: string;
  vin?: string;
  plateNumber?: string;
  fileHash?: string;
}

function buildContactHtml(data: LeadRequest): string {
  const formattedDate = data.preferredDate
    ? new Date(data.preferredDate).toLocaleDateString('ro-RO', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
    : 'Nespecificată';

  return `<!DOCTYPE html><html><head><meta charset="utf-8">
<style>
  body { font-family: 'Segoe UI', sans-serif; color: #1e3a5f; line-height: 1.6; }
  .container { max-width: 600px; margin: 0 auto; }
  .header { background: linear-gradient(135deg, #1e3a5f, #2d5a8f); color: white; padding: 24px; border-radius: 10px 10px 0 0; }
  .content { background: #f8fafc; padding: 24px; border: 1px solid #e2e8f0; }
  .field { margin-bottom: 12px; }
  .label { font-weight: 600; color: #64748b; font-size: 12px; text-transform: uppercase; }
  .value { font-size: 15px; margin-top: 4px; }
  .ref { background: #fef3c7; padding: 10px 16px; border-radius: 6px; font-weight: 700; display: inline-block; margin-top: 8px; }
  .footer { text-align: center; padding: 16px; color: #94a3b8; font-size: 11px; }
</style></head><body><div class="container">
  <div class="header">
    <h1 style="margin:0">📋 Lead Nou — Formular Contact</h1>
    <div class="ref">${escapeHtml(data.refCode)}</div>
  </div>
  <div class="content">
    <div class="field"><div class="label">Nume</div><div class="value">${escapeHtml(data.name)}</div></div>
    <div class="field"><div class="label">Telefon</div><div class="value"><a href="tel:${escapeHtml(data.phone)}">${escapeHtml(data.phone)}</a></div></div>
    ${data.email ? `<div class="field"><div class="label">Email</div><div class="value"><a href="mailto:${escapeHtml(data.email)}">${escapeHtml(data.email)}</a></div></div>` : ''}
    ${data.service ? `<div class="field"><div class="label">Serviciu</div><div class="value">${escapeHtml(data.service)}</div></div>` : ''}
    <div class="field"><div class="label">Data preferată</div><div class="value">${formattedDate}</div></div>
    <div class="field"><div class="label">Ora preferată</div><div class="value">${data.preferredTime ? escapeHtml(data.preferredTime) : 'Nespecificată'}</div></div>
    ${data.message ? `<div class="field"><div class="label">Mesaj</div><div class="value">${escapeHtml(data.message)}</div></div>` : ''}
  </div>
  <div class="footer">Alpha Insurance — Notificare automată</div>
</div></body></html>`;
}

function buildRcaFotoHtml(data: LeadRequest): string {
  return `<!DOCTYPE html><html><head><meta charset="utf-8">
<style>
  body { font-family: 'Segoe UI', sans-serif; color: #1e3a5f; line-height: 1.6; }
  .container { max-width: 600px; margin: 0 auto; }
  .header { background: linear-gradient(135deg, #1e3a5f, #2d5a8f); color: white; padding: 24px; border-radius: 10px 10px 0 0; }
  .content { background: #f8fafc; padding: 24px; border: 1px solid #e2e8f0; }
  .field { margin-bottom: 12px; }
  .label { font-weight: 600; color: #64748b; font-size: 12px; text-transform: uppercase; }
  .value { font-size: 15px; margin-top: 4px; }
  .ref { background: #fef3c7; padding: 10px 16px; border-radius: 6px; font-weight: 700; display: inline-block; margin-top: 8px; }
  .highlight { background: #dcfce7; padding: 12px; border-radius: 8px; border-left: 4px solid #22c55e; margin-top: 16px; }
  .footer { text-align: center; padding: 16px; color: #94a3b8; font-size: 11px; }
</style></head><body><div class="container">
  <div class="header">
    <h1 style="margin:0">📷 Ofertare Rapidă RCA — Scanare Foto</h1>
    <div class="ref">${escapeHtml(data.refCode)}</div>
  </div>
  <div class="content">
    <div class="field"><div class="label">Nume</div><div class="value">${escapeHtml(data.name)}</div></div>
    <div class="field"><div class="label">Telefon</div><div class="value"><a href="tel:${escapeHtml(data.phone)}">${escapeHtml(data.phone)}</a></div></div>
    ${data.cnp ? `<div class="field"><div class="label">CNP</div><div class="value">${escapeHtml(data.cnp)}</div></div>` : ''}
    ${data.plateNumber ? `<div class="field"><div class="label">Nr. Înmatriculare</div><div class="value">${escapeHtml(data.plateNumber)}</div></div>` : ''}
    ${data.vin ? `<div class="field"><div class="label">Serie Șasiu (VIN)</div><div class="value">${escapeHtml(data.vin)}</div></div>` : ''}
    ${data.fileHash ? `<div class="field"><div class="label">Hash Documente (SHA-256)</div><div class="value" style="font-size:11px;word-break:break-all;">${escapeHtml(data.fileHash)}</div></div>` : ''}
    <div class="highlight">
      <strong>📎 Documente atașate:</strong> Talonul și buletinul sunt incluse ca atașamente la acest email.
    </div>
  </div>
  <div class="footer">Alpha Insurance — Notificare automată</div>
</div></body></html>`;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    if (!RESEND_API_KEY) {
      throw new Error("RESEND_API_KEY is not configured");
    }

    const data: LeadRequest = await req.json();

    // Validate required fields
    if (!data.name || !data.phone || !data.refCode || !data.type) {
      return new Response(
        JSON.stringify({ success: false, error: "Câmpuri obligatorii lipsă." }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    if (data.name.length < 2 || data.name.length > 100) {
      return new Response(
        JSON.stringify({ success: false, error: "Numele trebuie să aibă între 2 și 100 caractere." }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    // Save lead to database
    const supabaseAdmin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
    const userAgent = req.headers.get('user-agent') || null;
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || req.headers.get('cf-connecting-ip') || null;

    const { error: dbError } = await supabaseAdmin.from('leads').insert({
      ref_code: data.refCode,
      type: data.type,
      source: 'web',
      name: data.name,
      phone: data.phone,
      email: data.email || null,
      service: data.service || null,
      preferred_date: data.preferredDate || null,
      preferred_time: data.preferredTime || null,
      message: data.message || null,
      has_attachments: !!(data.attachments && data.attachments.length > 0),
      attachment_count: data.attachments?.length || 0,
      cnp: data.cnp || null,
      vin: data.vin || null,
      plate_number: data.plateNumber || null,
      file_hash: data.fileHash || null,
      user_agent: userAgent,
      ip_address: ip,
    });

    if (dbError) {
      console.error("DB insert error:", dbError);
    }

    let subject = '';
    let html = '';

    switch (data.type) {
      case 'contact':
        subject = `[${data.refCode}] Programare Nouă: ${data.service || 'General'} — ${escapeHtml(data.name)}`;
        html = buildContactHtml(data);
        break;
      case 'rca-foto':
        subject = `[CERERE NOUA RCA] - ${escapeHtml(data.name)} - ${data.plateNumber ? escapeHtml(data.plateNumber) : 'Nr. nedisponibil'} (${data.refCode})`;
        html = buildRcaFotoHtml(data);
        break;
      case 'daune':
        subject = `[${data.refCode}] Dosar Daună — ${escapeHtml(data.name)}`;
        html = buildContactHtml(data);
        break;
      default:
        return new Response(
          JSON.stringify({ success: false, error: "Tip de lead necunoscut." }),
          { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
        );
    }

    const emailPayload: Record<string, unknown> = {
      from: "Alpha Insurance <office@asiguratot.ro>",
      to: ["officeautototalplus@gmail.com", "asigurator.ro@gmail.com"],
      subject,
      html,
    };

    if (data.attachments && data.attachments.length > 0) {
      emailPayload.attachments = data.attachments.map(att => ({
        filename: att.filename,
        content: att.content,
        content_type: att.filename.toLowerCase().endsWith('.png') ? 'image/png' : 'image/jpeg',
      }));
    }

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify(emailPayload),
    });

    const result = await response.json();

    if (!response.ok) {
      console.error("Resend API error:", result);
      return new Response(
        JSON.stringify({ success: false, error: "Eroare la trimiterea email-ului." }),
        { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    console.log(`Lead [${data.type}] sent: ${data.refCode} — Resend ID: ${result.id}`);

    return new Response(
      JSON.stringify({ success: true, refCode: data.refCode }),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  } catch (error: unknown) {
    console.error("Error in send-lead:", error);
    const msg = error instanceof Error ? error.message : "Eroare necunoscută";
    return new Response(
      JSON.stringify({ success: false, error: msg }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
};

serve(handler);
