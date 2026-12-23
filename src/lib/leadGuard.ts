/**
 * Server-side guard for the website's lead forms (23 Dec 2026, after hello@hybrgroup.net sent auto-replies to
 * addresses that never filled in a form).
 *
 * Why it exists: the Innovation Guide and ALPHA forms used to post straight from the browser to public n8n
 * webhooks. The URLs were readable in the page code and in this public repository, nothing checked the
 * submission, and n8n replied by email to whatever address it was given. Anyone (or any bot) could make
 * hello@ email any address. Now every form posts to this site first, and only submissions that pass these
 * checks reach n8n:
 *
 * 1. Honeypot: a hidden "bot-field" people never see. Filled in = a bot. We answer "ok" so the bot learns
 *    nothing, and forward nothing.
 * 2. Fill time: the form records when it was shown ("form_started_at"). Under 3 seconds, or missing, is not a
 *    person. Same silent "ok".
 * 3. Validation: one plausible email, sensible field lengths, no line breaks in single-line fields.
 * 4. Rate limits: per IP and per email address. Best effort (serverless instances do not share memory), so
 *    this is a brake, not a wall; the n8n side keeps its own limits.
 * 5. Shared secret: when HYBR_WEBHOOK_SECRET is set, every call to n8n carries it in the X-HYBR-Secret header.
 *    Once n8n's Webhook nodes require that header (Header Auth), calls that skip this site are refused.
 *
 * Webhook URLs come from environment variables so they can be changed (rotated) in Netlify without a code
 * change; the current URLs stay as defaults until then.
 */

import { NextRequest, NextResponse } from "next/server";

export type LeadFields = Record<string, string>;

const MIN_FILL_MS = 3_000;
const MAX_FIELD_LENGTH = 300;
const MAX_MESSAGE_LENGTH = 5_000;
const EMAIL_PATTERN = /^[^\s@<>()[\],;:"]{1,64}@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/;

// Best-effort, per server instance.
const hits = new Map<string, number[]>();

function limited(key: string, max: number, windowMs: number): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5_000) hits.clear();
  return recent.length > max;
}

function clientIp(req: NextRequest): string {
  return (
    req.headers.get("x-nf-client-connection-ip") ??
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown"
  );
}

export async function readFields(req: NextRequest): Promise<LeadFields | null> {
  const type = req.headers.get("content-type") ?? "";
  const fields: LeadFields = {};
  try {
    if (type.includes("application/json")) {
      const body = (await req.json()) as unknown;
      if (!body || typeof body !== "object" || Array.isArray(body)) return null;
      for (const [key, value] of Object.entries(body)) {
        if (typeof value === "string") fields[key] = value;
      }
    } else {
      const form = await req.formData();
      form.forEach((value, key) => {
        if (typeof value === "string") fields[key] = value;
      });
    }
  } catch {
    return null;
  }
  return fields;
}

type Verdict = { kind: "forward"; fields: LeadFields } | { kind: "drop" } | { kind: "reject"; status: number };

/** Decide what to do with a submission. `required` lists fields that must be non-empty. */
export function checkLead(req: NextRequest, fields: LeadFields, required: string[]): Verdict {
  if ((fields["bot-field"] ?? "").trim() !== "") return { kind: "drop" };

  const started = Number(fields["form_started_at"]);
  if (!Number.isFinite(started) || Date.now() - started < MIN_FILL_MS) return { kind: "drop" };

  const email = (fields.email ?? "").trim();
  if (!EMAIL_PATTERN.test(email) || email.length > 254) return { kind: "reject", status: 400 };

  for (const name of required) {
    if ((fields[name] ?? "").trim() === "") return { kind: "reject", status: 400 };
  }
  for (const [name, value] of Object.entries(fields)) {
    const longText = name === "message";
    if (value.length > (longText ? MAX_MESSAGE_LENGTH : MAX_FIELD_LENGTH)) return { kind: "reject", status: 400 };
    if (!longText && /[\r\n]/.test(value)) return { kind: "reject", status: 400 };
  }

  if (limited(`ip:${clientIp(req)}`, 5, 10 * 60_000)) return { kind: "reject", status: 429 };
  if (limited(`email:${email.toLowerCase()}`, 2, 60 * 60_000)) return { kind: "reject", status: 429 };

  const clean: LeadFields = {};
  for (const [name, value] of Object.entries(fields)) {
    if (name === "bot-field" || name === "form_started_at") continue;
    clean[name] = value.trim();
  }
  clean.email = email;
  return { kind: "forward", fields: clean };
}

export async function forwardToN8n(
  url: string,
  fields: LeadFields,
  encoding: "json" | "form",
): Promise<boolean> {
  const headers: Record<string, string> = {
    "Content-Type": encoding === "json" ? "application/json" : "application/x-www-form-urlencoded",
  };
  const secret = process.env.HYBR_WEBHOOK_SECRET;
  if (secret) headers["X-HYBR-Secret"] = secret;
  const body = encoding === "json" ? JSON.stringify(fields) : new URLSearchParams(fields).toString();
  try {
    const response = await fetch(url, { body, headers, method: "POST" });
    if (!response.ok) {
      // Logged for the Netlify function log (status only, no personal data).
      console.error(`n8n webhook answered ${response.status}`);
    }
    return response.ok;
  } catch {
    console.error("n8n webhook could not be reached");
    return false;
  }
}

/** One route handler per form. */
export function leadRoute(options: {
  webhook: () => string;
  required: string[];
  encoding: "json" | "form";
  extra?: LeadFields;
}) {
  return async function POST(req: NextRequest) {
    const fields = await readFields(req);
    if (!fields) return NextResponse.json({ error: "Bad request" }, { status: 400 });

    const verdict = checkLead(req, fields, options.required);
    if (verdict.kind === "drop") return NextResponse.json({ ok: true });
    if (verdict.kind === "reject") {
      return NextResponse.json({ error: "Submission refused" }, { status: verdict.status });
    }

    const ok = await forwardToN8n(options.webhook(), { ...verdict.fields, ...options.extra }, options.encoding);
    if (!ok) return NextResponse.json({ error: "Upstream error" }, { status: 502 });
    return NextResponse.json({ ok: true });
  };
}
