import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

interface ContactEmailRequest {
  fullName: string;
  email: string;
  countryCode: string;
  phone: string;
  projectType: string;
  customerType: string;
  description: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { fullName, email, countryCode, phone, projectType, customerType, description }: ContactEmailRequest = await req.json();

    console.log("Sending contact email for:", fullName, email);

    const emailHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>New Project Inquiry</title>
        </head>
        <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f4f4f4;">
          <table role="presentation" style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 40px 20px;">
                <table role="presentation" style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);">
                  <!-- Header -->
                  <tr>
                    <td style="background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%); padding: 30px 40px; text-align: center;">
                      <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 600;">DevXFive</h1>
                      <p style="color: #a0a0a0; margin: 10px 0 0 0; font-size: 14px;">New Project Inquiry</p>
                    </td>
                  </tr>
                  
                  <!-- Content -->
                  <tr>
                    <td style="padding: 40px;">
                      <h2 style="color: #1a1a2e; margin: 0 0 30px 0; font-size: 20px; border-bottom: 2px solid #e0e0e0; padding-bottom: 15px;">Contact Details</h2>
                      
                      <!-- Full Name -->
                      <table role="presentation" style="width: 100%; margin-bottom: 20px;">
                        <tr>
                          <td style="width: 140px; vertical-align: top; padding: 8px 0;">
                            <strong style="color: #666666; font-size: 14px;">Full Name:</strong>
                          </td>
                          <td style="vertical-align: top; padding: 8px 0;">
                            <span style="color: #1a1a2e; font-size: 14px;">${fullName}</span>
                          </td>
                        </tr>
                      </table>
                      
                      <!-- Email Address -->
                      <table role="presentation" style="width: 100%; margin-bottom: 20px;">
                        <tr>
                          <td style="width: 140px; vertical-align: top; padding: 8px 0;">
                            <strong style="color: #666666; font-size: 14px;">Email Address:</strong>
                          </td>
                          <td style="vertical-align: top; padding: 8px 0;">
                            <a href="mailto:${email}" style="color: #2563eb; font-size: 14px; text-decoration: none;">${email}</a>
                          </td>
                        </tr>
                      </table>
                      
                      <!-- Phone Number -->
                      <table role="presentation" style="width: 100%; margin-bottom: 20px;">
                        <tr>
                          <td style="width: 140px; vertical-align: top; padding: 8px 0;">
                            <strong style="color: #666666; font-size: 14px;">Phone Number:</strong>
                          </td>
                          <td style="vertical-align: top; padding: 8px 0;">
                            <span style="color: #1a1a2e; font-size: 14px;">${countryCode} ${phone}</span>
                          </td>
                        </tr>
                      </table>
                      
                      <!-- Project Type -->
                      <table role="presentation" style="width: 100%; margin-bottom: 20px;">
                        <tr>
                          <td style="width: 140px; vertical-align: top; padding: 8px 0;">
                            <strong style="color: #666666; font-size: 14px;">Project Type:</strong>
                          </td>
                          <td style="vertical-align: top; padding: 8px 0;">
                            <span style="background-color: #e0f2fe; color: #0369a1; padding: 4px 12px; border-radius: 4px; font-size: 13px; font-weight: 500;">${projectType}</span>
                          </td>
                        </tr>
                      </table>
                      
                      <!-- Customer Type -->
                      <table role="presentation" style="width: 100%; margin-bottom: 20px;">
                        <tr>
                          <td style="width: 140px; vertical-align: top; padding: 8px 0;">
                            <strong style="color: #666666; font-size: 14px;">Customer Type:</strong>
                          </td>
                          <td style="vertical-align: top; padding: 8px 0;">
                            <span style="background-color: #f0fdf4; color: #15803d; padding: 4px 12px; border-radius: 4px; font-size: 13px; font-weight: 500;">${customerType}</span>
                          </td>
                        </tr>
                      </table>
                      
                      <!-- Project Description -->
                      <h3 style="color: #1a1a2e; margin: 30px 0 15px 0; font-size: 16px;">Project Description</h3>
                      <div style="background-color: #f8f9fa; padding: 20px; border-radius: 6px; border-left: 4px solid #2563eb;">
                        <p style="color: #374151; font-size: 14px; line-height: 1.6; margin: 0; white-space: pre-wrap;">${description}</p>
                      </div>
                    </td>
                  </tr>
                  
                  <!-- Footer -->
                  <tr>
                    <td style="background-color: #f8f9fa; padding: 20px 40px; text-align: center; border-top: 1px solid #e0e0e0;">
                      <p style="color: #6b7280; font-size: 12px; margin: 0;">
                        This email was sent from the DevXFive contact form.
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </body>
      </html>
    `;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "DevXFive <onboarding@resend.dev>",
        to: ["devxfive@gmail.com"],
        subject: "New Project Inquiry – DevXFive",
        html: emailHtml,
        reply_to: email,
      }),
    });

    if (!res.ok) {
      const error = await res.text();
      console.error("Resend API error:", error);
      throw new Error(`Failed to send email: ${error}`);
    }

    const data = await res.json();
    console.log("Email sent successfully:", data);

    return new Response(JSON.stringify({ success: true, data }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  } catch (error: any) {
    console.error("Error in send-contact-email function:", error);
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
