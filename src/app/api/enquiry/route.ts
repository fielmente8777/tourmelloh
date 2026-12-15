import { NextResponse } from "next/server";
import { checkPayload, makeReference, summaryText, type EnquiryPayload } from "@/lib/enquiry";
import { SITE_URL, brand, leadForm } from "@/lib/site";

/**
 * Saves an enquiry as a lead on the Eazotel dashboard (nexon addcontacts, like the other Eazotel sites).
 * Every enquiry gets a reference first. Repeated taps with the same key return the same reference.
 * If the dashboard does not confirm the save, the guest is told plainly and offered WhatsApp/email
 * with the full summary: a request is never reported as received when it was not.
 */
const recent = new Map<string, { reference: string; delivered: boolean; at: number }>();

export async function POST(request: Request) {
  let p: EnquiryPayload;
  try {
    p = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "We could not read that request." }, { status: 400 });
  }
  if (p.website) return NextResponse.json({ ok: true, reference: makeReference(), delivered: true });
  if (!Number.isFinite(p.started) || Date.now() - p.started < 2500) {
    return NextResponse.json({ ok: false, error: "Please take a moment and send it again." }, { status: 400 });
  }
  const problem = checkPayload(p);
  if (problem) return NextResponse.json({ ok: false, error: problem }, { status: 422 });

  const key = String(p.idempotencyKey ?? "").slice(0, 80);
  const seen = key ? recent.get(key) : undefined;
  if (seen) return NextResponse.json({ ok: true, reference: seen.reference, delivered: seen.delivered, duplicate: true });

  const reference = makeReference();
  const text = summaryText(p, reference);
  const delivered = await deliver(p, text, request.headers.get("referer") || SITE_URL);
  if (delivered) await acknowledgeGuest(p, reference, text);
  if (key) {
    recent.set(key, { reference, delivered, at: Date.now() });
    for (const [k, v] of recent) if (Date.now() - v.at > 86_400_000) recent.delete(k);
  }
  return NextResponse.json({ ok: true, reference, delivered, summary: text });
}

async function deliver(p: EnquiryPayload, text: string, sourceUrl: string) {
  const dates = p.wishlist?.dates;
  const exact = dates?.mode === "exact";
  try {
    const res = await fetch("https://nexon.eazotel.com/eazotel/addcontacts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        Domain: leadForm.domain,
        Name: p.contact.name.trim(),
        email: p.contact.email.trim(),
        Contact: p.contact.phone.replace(/\s+/g, ""),
        check_in: exact ? dates?.from ?? "" : "",
        check_out: exact ? dates?.to ?? "" : "",
        Description: text,
        created_from: "webform",
        source_url: sourceUrl,
        hId: leadForm.hid,
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) return false;
    const data = await res.json().catch(() => null);
    return Boolean(data?.Status);
  } catch {
    return false;
  }
}

/**
 * Confirmation email to the guest through Resend, sent only after the lead is saved on the dashboard.
 * Same conditions as before: RESEND_API_KEY, ENQUIRY_FROM and ENQUIRY_ACK=1 must be set (verified domain).
 * A failure here never affects the lead or what the guest sees.
 */
async function acknowledgeGuest(p: EnquiryPayload, reference: string, text: string) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM;
  const to = p.contact.email.trim();
  if (!key || !from || !to || process.env.ENQUIRY_ACK !== "1") return;
  await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", "Idempotency-Key": `${reference}-${to}` },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: brand.email,
      subject: `We have your request · ${reference}`,
      text: `Thank you, ${p.contact.name.trim().split(" ")[0]}.\n\nTourmelloh has received your request (reference ${reference}). We review your selections, check feasibility and availability, and send a complete quotation before any payment.\n\n${text}\n\nTourmelloh · ${brand.phone} · ${brand.email}`,
    }),
    signal: AbortSignal.timeout(10000),
  }).catch(() => undefined);
}

/* ---------------------------------------------------------------------------------------------
 * BACKUP: original email delivery through Resend (before leads moved to the Eazotel dashboard).
 * Sent every enquiry to tourmelloh@gmail.com, plus an optional acknowledgement to the guest
 * (the guest acknowledgement is live again above, in acknowledgeGuest).
 * Needs env: RESEND_API_KEY, ENQUIRY_FROM (optional: ENQUIRY_TO, ENQUIRY_ACK=1).
 * To restore: uncomment the imports and this function, and in POST call
 *   const delivered = await deliverByEmail(p, reference, text);
 *
 * import { LEAD_LABEL, LEAD_ROUTE } from "@/lib/enquiry";
 * import { brand, mailboxes } from "@/lib/site";
 *
 * async function deliverByEmail(p: EnquiryPayload, reference: string, text: string) {
 *   const key = process.env.RESEND_API_KEY;
 *   const from = process.env.ENQUIRY_FROM;
 *   if (!key || !from) return false;
 *   const send = (body: object) =>
 *     fetch("https://api.resend.com/emails", {
 *       method: "POST",
 *       headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", "Idempotency-Key": `${reference}-${"to" in body ? String((body as { to: string[] }).to[0]) : ""}` },
 *       body: JSON.stringify(body),
 *     }).then((r) => r.ok).catch(() => false);
 *
 *   const staff = await send({
 *     from,
 *     to: [process.env.ENQUIRY_TO || mailboxes[LEAD_ROUTE[p.type]]],
 *     reply_to: p.contact.email || undefined,
 *     subject: `${reference} · ${LEAD_LABEL[p.type]} · ${p.contact.name}`,
 *     text,
 *   });
 *   // Acknowledgement to the guest, only once a verified sending domain is configured.
 *   if (staff && p.contact.email && process.env.ENQUIRY_ACK === "1") {
 *     await send({
 *       from,
 *       to: [p.contact.email],
 *       reply_to: brand.email,
 *       subject: `We have your request · ${reference}`,
 *       text: `Thank you, ${p.contact.name.split(" ")[0]}.\n\nTourmelloh has received your request (reference ${reference}). We review your selections, check feasibility and availability, and send a complete quotation before any payment.\n\n${text}\n\nTourmelloh · ${brand.phone} · ${brand.email}`,
 *     });
 *   }
 *   return staff;
 * }
 * ------------------------------------------------------------------------------------------- */
