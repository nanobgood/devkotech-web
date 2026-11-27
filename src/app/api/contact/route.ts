import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { contactSchema } from "@/lib/contact-schema";
import { rateLimit } from "@/lib/rate-limit";
import { sanitizeEmail, sanitizeText } from "@/lib/sanitize";

export const runtime = "nodejs";

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || "local";
  return `contact:${ip}`;
}

async function persistLead(payload: Record<string, unknown>) {
  const dir = path.join(process.cwd(), "data", "leads");
  await fs.mkdir(dir, { recursive: true });
  const file = path.join(dir, `${Date.now()}.json`);
  // Store only sanitized fields — avoid dumping raw headers / PII extras
  await fs.writeFile(file, JSON.stringify(payload, null, 2), "utf8");
}

async function sendEmail(payload: {
  name: string;
  email: string;
  company?: string;
  need: string;
  message: string;
  locale: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || "contacto@devkotech.com";
  const from = process.env.CONTACT_FROM_EMAIL || "noreply@devkotech.com";

  if (!apiKey) {
    console.info("[contact] RESEND_API_KEY missing — lead stored locally only");
    return { delivered: false as const };
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: payload.email,
      subject: `[DevKoTech] ${payload.need} — ${payload.name}`,
      text: [
        `Name: ${payload.name}`,
        `Email: ${payload.email}`,
        `Company: ${payload.company || "—"}`,
        `Need: ${payload.need}`,
        `Locale: ${payload.locale}`,
        "",
        payload.message,
      ].join("\n"),
    }),
  });

  if (!res.ok) {
    console.error("[contact] Resend error status", res.status);
    return { delivered: false as const };
  }

  return { delivered: true as const };
}

export async function POST(request: Request) {
  const limited = rateLimit(clientKey(request));
  if (!limited.ok) {
    return NextResponse.json(
      { ok: false, error: "rate_limited" },
      {
        status: 429,
        headers: { "Retry-After": String(limited.retryAfterSec) },
      },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "validation", issues: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const data = parsed.data;

  // Honeypot tripped
  if (data.website && data.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const clean = {
    name: sanitizeText(data.name, 100),
    email: sanitizeEmail(data.email),
    company: data.company ? sanitizeText(data.company, 120) : "",
    need: data.need,
    message: sanitizeText(data.message, 2000),
    locale: data.locale,
    receivedAt: new Date().toISOString(),
  };

  try {
    await persistLead(clean);
    await sendEmail(clean);
  } catch (err) {
    console.error("[contact] processing failed", err instanceof Error ? err.name : "unknown");
    return NextResponse.json({ ok: false, error: "server" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
