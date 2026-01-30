import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

interface AppointmentRequest {
  name: string;
  email: string;
  phone: string;
  service: string;
  preferredDate?: string;
  preferredTime?: string;
  message?: string;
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
    return { error: data.message || "Failed to send email" };
  }
  return { id: data.id };
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    if (!RESEND_API_KEY) {
      throw new Error("RESEND_API_KEY is not configured");
    }

    const appointment: AppointmentRequest = await req.json();
    console.log("Received appointment request:", appointment);

    if (!appointment.name || !appointment.email || !appointment.phone || !appointment.service) {
      throw new Error("Lipsesc câmpuri obligatorii");
    }

    const formattedDate = appointment.preferredDate 
      ? new Date(appointment.preferredDate).toLocaleDateString('ro-RO', {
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
              <div class="value" style="font-size: 18px; font-weight: 600;">${appointment.service}</div>
            </div>
            
            <h3 style="margin-top: 25px; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px;">Informații Client</h3>
            
            <div class="field">
              <div class="label">Nume Complet</div>
              <div class="value">${appointment.name}</div>
            </div>
            
            <div class="field">
              <div class="label">Email</div>
              <div class="value"><a href="mailto:${appointment.email}">${appointment.email}</a></div>
            </div>
            
            <div class="field">
              <div class="label">Telefon</div>
              <div class="value"><a href="tel:${appointment.phone}">${appointment.phone}</a></div>
            </div>
            
            <h3 style="margin-top: 25px; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px;">Detalii Programare</h3>
            
            <div class="field">
              <div class="label">Data Preferată</div>
              <div class="value">${formattedDate}</div>
            </div>
            
            <div class="field">
              <div class="label">Ora Preferată</div>
              <div class="value">${appointment.preferredTime || 'Nespecificată'}</div>
            </div>
            
            ${appointment.message ? `
            <div class="field">
              <div class="label">Mesaj Adițional</div>
              <div class="value" style="background: white; padding: 15px; border-radius: 8px; border: 1px solid #e2e8f0;">${appointment.message}</div>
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
      ["appointments@alpha-insurance.ro"],
      `Programare Nouă: ${appointment.service} - ${appointment.name}`,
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
            <p>Dragă ${appointment.name},</p>
            
            <p>Vă mulțumim că ați ales Alpha Insurance. Am primit cererea dumneavoastră de programare pentru <strong>${appointment.service}</strong>.</p>
            
            <p>Un reprezentant al echipei noastre vă va contacta în cel mai scurt timp pentru a confirma detaliile programării.</p>
            
            <p><strong>Detalii cerere:</strong></p>
            <ul>
              <li>Serviciu: ${appointment.service}</li>
              <li>Data preferată: ${formattedDate}</li>
              <li>Ora preferată: ${appointment.preferredTime || 'Nespecificată'}</li>
            </ul>
            
            <p>Dacă aveți întrebări, nu ezitați să ne contactați:</p>
            <ul>
              <li>📞 Telefon: +40 700 000 000</li>
              <li>📧 Email: contact@alpha-insurance.ro</li>
            </ul>
            
            <p style="text-align: center;">
              <a href="tel:+40700000000" class="button">Sună Acum</a>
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
      [appointment.email],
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
