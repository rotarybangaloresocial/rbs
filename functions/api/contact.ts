// Cloudflare Pages Function for POST /api/contact
// Configure RESEND_API_KEY and CONTACT_TO_EMAIL in Cloudflare Pages Environment Variables.

interface Env {
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
}

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  inquiryType?: string;
  subject?: string;
  message?: string;
  website?: string;
}

export const onRequestPost = async (context: {
  request: Request;
  env: Env;
}): Promise<Response> => {
  try {
    const body = (await context.request.json()) as ContactPayload;

    // Honeypot check: pretend success for bots
    if (body.website && body.website.trim().length > 0) {
      return Response.json({ ok: true });
    }

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (!name || !email || !message) {
      return Response.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    if (!context.env.RESEND_API_KEY) {
      return Response.json(
        { error: "Email delivery is not configured yet." },
        { status: 503 }
      );
    }

    const toEmail = context.env.CONTACT_TO_EMAIL || "ghosh.arini@gmail.com";
    const fromEmail =
      context.env.CONTACT_FROM_EMAIL || "Rotary Bangalore Social <onboarding@resend.dev>";
    const subjectLine =
      body.subject?.trim() ||
      `[${body.inquiryType || "Website Inquiry"}] Message from ${name}`;

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${context.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: subjectLine,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Phone: ${body.phone?.trim() || "Not provided"}`,
          `Topic: ${body.inquiryType || "General"}`,
          "",
          "Message:",
          message,
        ].join("\n"),
      }),
    });

    if (!resendRes.ok) {
      return Response.json(
        { error: "Failed to send email via provider." },
        { status: 502 }
      );
    }

    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "Invalid request payload." }, { status: 400 });
  }
};
