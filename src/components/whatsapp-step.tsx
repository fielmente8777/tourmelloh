"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { WhatsAppIcon, whatsappHref } from "@/components/whatsapp-link";

const ASKED = "tm_wa";
const asked = () => { try { return sessionStorage.getItem(ASKED) === "1"; } catch { return false; } };
const remember = () => { try { sessionStorage.setItem(ASKED, "1"); } catch { /* storage blocked: ask again next time */ } };
const track = (event: string) => {
  const w = window as unknown as { dataLayer?: object[] };
  (w.dataLayer ??= []).push({ event });
};

/**
 * Asks for a name and number before the first WhatsApp chat of a visit, and saves them to the dashboard
 * through /api/enquiry, so an ad visitor who never sends the message is still a lead.
 * It catches every wa.me link on the site. Links marked data-wa-direct, and the thank-you page, skip it.
 * Opening the chat is a real click on a wa.me link, so the GTM WhatsApp conversion counts it as before.
 */
export function WhatsAppStep() {
  const dialog = useRef<HTMLDialogElement>(null);
  const go = useRef<HTMLAnchorElement>(null);
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});

  useEffect(() => {
    if (Intl.DateTimeFormat().resolvedOptions().timeZone.match(/^Asia\/(Kolkata|Calcutta)$/)) setPhone("+91 ");
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>('a[href*="wa.me/"]');
      if (!link || !dialog.current?.showModal || !go.current) return;
      if (link.hasAttribute("data-wa-direct") || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (location.pathname.startsWith("/thank-you") || asked()) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      go.current.href = link.href;
      setErrors({});
      dialog.current.showModal();
      track("wa_step_open");
    };
    window.addEventListener("click", onClick, true);
    return () => window.removeEventListener("click", onClick, true);
  }, []);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const digits = phone.replace(/\D/g, "");
    const full = phone.trim().startsWith("+") ? phone.trim() : digits.length === 10 ? `+91 ${digits}` : `+${digits}`;
    const problems = {
      name: name.length < 2 ? "Please enter your name." : undefined,
      phone: digits.length < (full.startsWith("+91") ? 12 : 8) && !(digits.length === 10 && full.startsWith("+91 "))
        ? "Please enter your number with its country code." : undefined,
    };
    setErrors(problems);
    if (problems.name || problems.phone) {
      form.querySelector<HTMLInputElement>(problems.name ? "[name=name]" : "[name=phone]")?.focus();
      return;
    }
    const save = () => fetch("/api/enquiry", {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "custom", idempotencyKey: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        started: performance.timeOrigin, website: String(data.get("website") ?? ""),
        contact: { name, email: "", phone: full, replyChannel: "WhatsApp" },
        marketingConsent: false, fields: { Source: "WhatsApp button" }, context: location.pathname,
      }),
    }).then((r) => r.json()).then((j) => Boolean(j?.ok && j?.delivered)).catch(() => false);
    save().then((ok) => ok || save()).then((ok) => track(ok ? "wa_lead_saved" : "wa_lead_failed"));
    go.current?.click(); // still inside the guest's tap, so the browser allows the new tab
  }

  return (
    <dialog ref={dialog} className="wa-step" aria-labelledby="wa-step-title">
      <button type="button" className="wa-step-close" aria-label="Close" onClick={() => dialog.current?.close()}><X size={22} aria-hidden="true" /></button>
      <form onSubmit={submit} noValidate>
        <h2 id="wa-step-title">Chat on WhatsApp</h2>
        <p>Leave your name and number so we can reply even if the chat drops.</p>
        <label>Your name
          <input name="name" autoComplete="name" autoFocus aria-invalid={Boolean(errors.name)} aria-describedby="wa-step-name" />
        </label>
        <span id="wa-step-name" className="wa-step-error" role="alert">{errors.name}</span>
        <label>WhatsApp number
          <input name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="With country code" value={phone}
            onChange={(e) => setPhone(e.target.value)} aria-invalid={Boolean(errors.phone)} aria-describedby="wa-step-phone" />
        </label>
        <span id="wa-step-phone" className="wa-step-error" role="alert">{errors.phone}</span>
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ display: "none" }} />
        <button type="submit" className="wa-step-go"><WhatsAppIcon size={19} /> Continue to WhatsApp</button>
        <a ref={go} href={whatsappHref} data-wa-direct="" target="_blank" rel="noopener noreferrer" className="wa-step-skip"
          onClick={() => { remember(); setTimeout(() => dialog.current?.close(), 0); }}>Skip and open WhatsApp</a>
        <a href="/privacy" className="wa-step-privacy">Privacy</a>
      </form>
    </dialog>
  );
}
