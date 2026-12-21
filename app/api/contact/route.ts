import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_MESSAGE_LENGTH = 5_000;

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request body." }, { status: 400 });
  }

  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const company = String(body.company || "").trim();
  const budget = String(body.budget || "").trim();
  const message = String(body.message || "").trim();

  if (!name || !email || !message) {
    return NextResponse.json(
      { ok: false, error: "Name, email, and message are required." },
      { status: 400 }
    );
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "Enter a valid email address." }, { status: 400 });
  }
  if (message.length < 10) {
    return NextResponse.json(
      { ok: false, error: "Message is too short — tell us a bit more." },
      { status: 400 }
    );
  }
  if (message.length > MAX_MESSAGE_LENGTH) {
    return NextResponse.json(
      { ok: false, error: "Your message is too long. Please shorten it and try again." },
      { status: 400 }
    );
  }

  const resendKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;

  if (!resendKey || !toEmail || !fromEmail) {
    console.error("Contact email is not configured. Set RESEND_API_KEY, CONTACT_TO_EMAIL, and CONTACT_FROM_EMAIL.");
    return NextResponse.json(
      { ok: false, error: "Our contact form is temporarily unavailable. Please email us directly." },
      { status: 503 }
    );
  }

  try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `New enquiry from ${name}${company ? ` (${company})` : ""}`,
          text: `Name: ${name}\nEmail: ${email}\nCompany: ${company || "—"}\nBudget: ${budget}\n\n${message}`,
          html: `<div style="font-family:Arial,sans-serif;color:#12121A"><h1 style="margin:0 0 20px;padding:20px;background:#0B0F1E;color:#F6F4EF">New project enquiry</h1><p><strong>Name:</strong> ${escapeHtml(name)}</p><p><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></p><p><strong>Company:</strong> ${escapeHtml(company || "Not provided")}</p><p><strong>Budget:</strong> ${escapeHtml(budget || "Not provided")}</p><hr><p><strong>Project details</strong></p><p style="white-space:pre-wrap">${escapeHtml(message)}</p></div>`,
        }),
      });
      if (!res.ok) {
        console.error("Resend API error", await res.text());
        return NextResponse.json(
          { ok: false, error: "Could not send your message right now. Please email us directly." },
          { status: 502 }
        );
      }
      const delivery = (await res.json().catch(() => null)) as { id?: string } | null;
      console.info("Contact email accepted by Resend", { id: delivery?.id });
  } catch (err) {
      console.error("Contact form email failed", err);
      return NextResponse.json(
        { ok: false, error: "Could not send your message right now. Please email us directly." },
        { status: 502 }
      );
  }

  return NextResponse.json({ ok: true });
}
