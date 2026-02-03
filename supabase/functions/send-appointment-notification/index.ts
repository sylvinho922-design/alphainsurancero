import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.1";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const TURNSTILE_SECRET_KEY = Deno.env.get("TURNSTILE_SECRET_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

// Allowed services whitelist
const ALLOWED_SERVICES = [
  'Asigurare RCA',
  'Asigurare CASCO', 
  'Carte Verde',
  'Asistență Rutieră',
  'Consultanță Generală',
  'Altele'
];

// Rate limit configuration
const RATE_LIMIT = 3; // Max 3 requests per window
const RATE_WINDOW_SECONDS = 3600; // 1 hour

interface AppointmentRequest {
  name: string;
  email: string;
  phone: string;
  service: string;
  preferredDate?: string;
  preferredTime?: string;
  message?: string;
  website?: string; // Honeypot field - should be empty
  turnstileToken?: string; // Cloudflare Turnstile token
}

// Verify Cloudflare Turnstile token
async function verifyTurnstileToken(token: string, clientIp: string): Promise<boolean> {
  if (!TURNSTILE_SECRET_KEY) {
    console.warn("TURNSTILE_SECRET_KEY not configured, skipping verification");
    return true; // Allow if not configured (for backward compatibility)
  }

  try {
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        secret: TURNSTILE_SECRET_KEY,
        response: token,
        remoteip: clientIp,
      }),
    });

    const result = await response.json();
    console.log("Turnstile verification result:", result.success ? "success" : "failed");
    return result.success === true;
  } catch (error) {
    console.error("Turnstile verification error:", error);
    return false;
  }
}

// Input validation functions
function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email) && email.length <= 255;
}

function validatePhone(phone: string): boolean {
  // Accept Romanian phone formats: +40XXXXXXXXX, 07XXXXXXXX, or international formats
  const phoneRegex = /^(\+40|0040|0)?[0-9]{9,10}$/;
  return phoneRegex.test(phone.replace(/[\s-]/g, ''));
}

function validateName(name: string): boolean {
  return name.length >= 2 && name.length <= 100;
}

function validateService(service: string): boolean {
  return ALLOWED_SERVICES.includes(service);
}

function validateMessage(message: string | undefined): boolean {
  return !message || message.length <= 1000;
}

function escapeHtml(text: string): string {
  const htmlEntities: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  };
  return text.replace(/[&<>"']/g, (char) => htmlEntities[char] || char);
}

interface RateLimitResult {
  allowed: boolean;
  current_count: number;
  reset_at: string;
}

// Database-backed rate limiting (persistent across cold starts)
async function checkRateLimitDb(
  identifier: string,
  endpoint: string
): Promise<{ allowed: boolean; currentCount: number; resetAt: Date | null }> {
  try {
    const supabaseAdmin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);
    
    const { data, error } = await supabaseAdmin.rpc('check_rate_limit', {
      p_identifier: identifier,
      p_endpoint: endpoint,
      p_max_requests: RATE_LIMIT,
      p_window_seconds: RATE_WINDOW_SECONDS
    });

    if (error) {
      console.error("Rate limit check error:", error);
      // On error, allow the request but log it
      return { allowed: true, currentCount: 0, resetAt: null };
    }

    const results = data as RateLimitResult[] | null;
    const result = results?.[0];
    return {
      allowed: result?.allowed ?? true,
      currentCount: result?.current_count ?? 0,
      resetAt: result?.reset_at ? new Date(result.reset_at) : null
    };
  } catch (error) {
    console.error("Rate limit check exception:", error);
    return { allowed: true, currentCount: 0, resetAt: null };
  }
}

async function sendEmail(to: string[], subject: string, html: string): Promise<{ id?: string; error?: string }> {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${RESEND_API_KEY}`,
    },
    body: JSON.stringify({
      from: "Alpha Insurance <onboarding@resend.dev>",
      to,
      subject,
      html,
    }),
  });

  const data = await response.json();
  if (!response.ok) {
    console.error("Resend API error:", data);
    return { error: "Failed to send email" };
  }
  return { id: data.id };
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    if (!RESEND_API_KEY) {
      console.error("RESEND_API_KEY is not configured");
      throw new Error("Serviciul de email nu este disponibil momentan.");
    }

    // Get client IP for rate limiting
    const clientIp = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || 
                     req.headers.get("cf-connecting-ip") || 
                     "unknown";
    
    // Check database-backed rate limit (persistent across cold starts)
    const rateLimitResult = await checkRateLimitDb(clientIp, 'send-appointment-notification');
    
    if (!rateLimitResult.allowed) {
      console.warn(`Rate limit exceeded for IP: ${clientIp} (${rateLimitResult.currentCount} requests)`);
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: "Prea multe cereri. Vă rugăm să încercați din nou mai târziu." 
        }),
        {
          status: 429,
          headers: { 
            "Content-Type": "application/json",
            "Retry-After": rateLimitResult.resetAt 
              ? Math.ceil((rateLimitResult.resetAt.getTime() - Date.now()) / 1000).toString()
              : "3600",
            ...corsHeaders 
          },
        }
      );
    }

    const appointment: AppointmentRequest = await req.json();
    console.log("Received appointment request from IP:", clientIp, `(request ${rateLimitResult.currentCount}/${RATE_LIMIT})`);

    // Verify Turnstile token FIRST (before any other processing)
    if (!appointment.turnstileToken) {
      console.warn("Missing Turnstile token");
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: "Verificarea de securitate a eșuat. Vă rugăm să reîncărcați pagina și să încercați din nou." 
        }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    const isTurnstileValid = await verifyTurnstileToken(appointment.turnstileToken, clientIp);
    if (!isTurnstileValid) {
      console.warn("Turnstile verification failed for IP:", clientIp);
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: "Verificarea de securitate a eșuat. Vă rugăm să încercați din nou." 
        }),
        {
          status: 403,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Check honeypot field - bots will fill this
    if (appointment.website) {
      console.warn("Honeypot triggered - likely bot submission");
      // Return success to not alert the bot, but don't process
      return new Response(
        JSON.stringify({ success: true, message: "Programarea a fost înregistrată." }),
        {
          status: 200,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Validate required fields presence
    if (!appointment.name || !appointment.email || !appointment.phone || !appointment.service) {
      return new Response(
        JSON.stringify({ success: false, error: "Lipsesc câmpuri obligatorii." }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Validate input formats
    const validationErrors: string[] = [];
    
    if (!validateName(appointment.name)) {
      validationErrors.push("Numele trebuie să aibă între 2 și 100 de caractere.");
    }
    
    if (!validateEmail(appointment.email)) {
      validationErrors.push("Adresa de email nu este validă.");
    }
    
    if (!validatePhone(appointment.phone)) {
      validationErrors.push("Numărul de telefon nu este valid.");
    }
    
    if (!validateService(appointment.service)) {
      validationErrors.push("Serviciul selectat nu este valid.");
    }
    
    if (!validateMessage(appointment.message)) {
      validationErrors.push("Mesajul nu poate depăși 1000 de caractere.");
    }

    if (validationErrors.length > 0) {
      return new Response(
        JSON.stringify({ success: false, error: validationErrors.join(" ") }),
        {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders },
        }
      );
    }

    // Sanitize inputs for HTML output
    const sanitizedAppointment = {
      name: escapeHtml(appointment.name.trim()),
      email: escapeHtml(appointment.email.trim().toLowerCase()),
      phone: escapeHtml(appointment.phone.trim()),
      service: escapeHtml(appointment.service),
      preferredDate: appointment.preferredDate,
      preferredTime: appointment.preferredTime ? escapeHtml(appointment.preferredTime) : undefined,
      message: appointment.message ? escapeHtml(appointment.message.trim()) : undefined
    };

    const formattedDate = sanitizedAppointment.preferredDate 
      ? new Date(sanitizedAppointment.preferredDate).toLocaleDateString('ro-RO', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        })
      : 'Nespecificată';

    // Send notification email to the company
    const companyEmailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #1e3a5f; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #1e3a5f 0%, #2d5a8f 100%); color: white; padding: 30px; border-radius: 10px 10px 0 0; }
          .content { background: #f8fafc; padding: 30px; border: 1px solid #e2e8f0; }
          .field { margin-bottom: 15px; }
          .label { font-weight: 600; color: #64748b; font-size: 12px; text-transform: uppercase; }
          .value { font-size: 16px; color: #1e3a5f; margin-top: 5px; }
          .highlight { background: #fef3c7; padding: 15px; border-radius: 8px; border-left: 4px solid #d4af37; }
          .footer { text-align: center; padding: 20px; color: #64748b; font-size: 12px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="margin: 0;">🚗 Programare Nouă</h1>
            <p style="margin: 10px 0 0 0; opacity: 0.9;">A fost primită o cerere de programare.</p>
          </div>
          <div class="content">
            <div class="highlight">
              <div class="label">Serviciu Solicitat</div>
              <div class="value" style="font-size: 18px; font-weight: 600;">${sanitizedAppointment.service}</div>
            </div>
            
            <h3 style="margin-top: 25px; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px;">Informații Client</h3>
            
            <div class="field">
              <div class="label">Nume Complet</div>
              <div class="value">${sanitizedAppointment.name}</div>
            </div>
            
            <div class="field">
              <div class="label">Email</div>
              <div class="value"><a href="mailto:${sanitizedAppointment.email}">${sanitizedAppointment.email}</a></div>
            </div>
            
            <div class="field">
              <div class="label">Telefon</div>
              <div class="value"><a href="tel:${sanitizedAppointment.phone}">${sanitizedAppointment.phone}</a></div>
            </div>
            
            <h3 style="margin-top: 25px; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px;">Detalii Programare</h3>
            
            <div class="field">
              <div class="label">Data Preferată</div>
              <div class="value">${formattedDate}</div>
            </div>
            
            <div class="field">
              <div class="label">Ora Preferată</div>
              <div class="value">${sanitizedAppointment.preferredTime || 'Nespecificată'}</div>
            </div>
            
            ${sanitizedAppointment.message ? `
            <div class="field">
              <div class="label">Mesaj Adițional</div>
              <div class="value" style="background: white; padding: 15px; border-radius: 8px; border: 1px solid #e2e8f0;">${sanitizedAppointment.message}</div>
            </div>
            ` : ''}
          </div>
          <div class="footer">
            <p>Această notificare a fost trimisă automat de sistemul Alpha Insurance.</p>
          </div>
        </div>
      </body>
      </html>
    `;

    const emailResult = await sendEmail(
      ["programari@alpha-insurance.ro"],
      `Programare Nouă: ${sanitizedAppointment.service} - ${sanitizedAppointment.name}`,
      companyEmailHtml
    );

    if (emailResult.error) {
      console.error("Failed to send company notification:", emailResult.error);
    } else {
      console.log("Company notification sent:", emailResult.id);
    }

    // Send confirmation email to the client
    const clientEmailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #1e3a5f; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #1e3a5f 0%, #2d5a8f 100%); color: white; padding: 30px; border-radius: 10px 10px 0 0; text-align: center; }
          .content { background: #f8fafc; padding: 30px; border: 1px solid #e2e8f0; }
          .footer { text-align: center; padding: 20px; background: #1e3a5f; color: white; border-radius: 0 0 10px 10px; }
          .button { display: inline-block; background: #d4af37; color: #1e3a5f; padding: 12px 30px; text-decoration: none; border-radius: 6px; font-weight: 600; margin-top: 20px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="margin: 0;">✅ Mulțumim pentru cerere!</h1>
          </div>
          <div class="content">
            <p>Dragă ${sanitizedAppointment.name},</p>
            
            <p>Vă mulțumim că ați ales Alpha Insurance. Am primit cererea dumneavoastră de programare pentru <strong>${sanitizedAppointment.service}</strong>.</p>
            
            <p>Un reprezentant al echipei noastre vă va contacta în cel mai scurt timp pentru a confirma detaliile programării.</p>
            
            <p><strong>Detalii cerere:</strong></p>
            <ul>
              <li>Serviciu: ${sanitizedAppointment.service}</li>
              <li>Data preferată: ${formattedDate}</li>
              <li>Ora preferată: ${sanitizedAppointment.preferredTime || 'Nespecificată'}</li>
            </ul>
            
            <p>Dacă aveți întrebări, nu ezitați să ne contactați:</p>
            <ul>
              <li>📞 Telefon: +40 748 123 456</li>
              <li>📧 Email: officeautototalplus@gmail.com</li>
            </ul>
            
            <p style="text-align: center;">
              <a href="tel:+40748123456" class="button">Sună Acum</a>
            </p>
          </div>
          <div class="footer">
            <p style="margin: 0;">Alpha Insurance SRL</p>
            <p style="margin: 5px 0 0 0; opacity: 0.8;">Nr. 76, Sat Casin, Județul Bacău, România</p>
          </div>
        </div>
      </body>
      </html>
    `;

    const confirmationResult = await sendEmail(
      [sanitizedAppointment.email],
      "Confirmare Programare - Alpha Insurance",
      clientEmailHtml
    );

    if (confirmationResult.error) {
      console.error("Failed to send client confirmation:", confirmationResult.error);
    } else {
      console.log("Client confirmation sent:", confirmationResult.id);
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: "Programarea a fost înregistrată și notificările au fost trimise." 
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  } catch (error: unknown) {
    console.error("Error in send-appointment-notification function:", error);
    const errorMessage = error instanceof Error ? error.message : "Eroare necunoscută";
    return new Response(
      JSON.stringify({ success: false, error: errorMessage }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
