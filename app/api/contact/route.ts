import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { isRateLimited } from "@/lib/rateLimit";

export const runtime = "nodejs";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") || "unknown";
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429 }
    );
  }

  let body: Record<string, string>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot: if filled, silently accept and discard
  if (body.website_confirm) {
    return NextResponse.json({ ok: true });
  }

  const {
    fullName = "",
    businessName = "",
    email = "",
    phone = "",
    website = "",
    budget = "",
    challenge = "",
    source = "",
  } = body;

  if (!fullName.trim() || !businessName.trim() || !email.trim()) {
    return NextResponse.json(
      { error: "Full name, business name, and email are required." },
      { status: 400 }
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || "marce@tolius.com";
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "audit@tolius.com";

  if (!apiKey) {
    console.error("RESEND_API_KEY is not configured.");
    return NextResponse.json({ error: "Email service not configured." }, { status: 500 });
  }

  const resend = new Resend(apiKey);

  const html = `
    <h2>New Audit Request — ${escapeHtml(businessName)}</h2>
    <p><strong>Full Name:</strong> ${escapeHtml(fullName)}</p>
    <p><strong>Business Name:</strong> ${escapeHtml(businessName)}</p>
    <p><strong>Email:</strong> ${escapeHtml(email)}</p>
    <p><strong>Phone:</strong> ${escapeHtml(phone || "—")}</p>
    <p><strong>Website:</strong> ${escapeHtml(website || "—")}</p>
    <p><strong>Monthly Marketing Budget:</strong> ${escapeHtml(budget || "—")}</p>
    <p><strong>Biggest Marketing Challenge:</strong><br/>${escapeHtml(challenge || "—")}</p>
    <p><strong>How They Heard About Us:</strong> ${escapeHtml(source || "—")}</p>
  `;

  try {
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      subject: `New Audit Request — ${businessName}`,
      html,
      reply_to: email,
    });

    if (error) {
      console.error("Resend API returned an error:", error);
      return NextResponse.json({ error: "Failed to send email." }, { status: 500 });
    }
  } catch (err) {
    console.error("Failed to send email:", err);
    return NextResponse.json({ error: "Failed to send email." }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
