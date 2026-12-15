import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { WhatsAppIcon } from "@/components/whatsapp-link";
import { brand } from "@/lib/brand";
import { whatsappUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Thank you | Tourmelloh",
  description: "Your enquiry has reached Tourmelloh.",
  robots: { index: false, follow: false },
};

export default async function ThankYouPage({ searchParams }: { searchParams: Promise<{ ref?: string }> }) {
  const { ref } = await searchParams;
  const reference = typeof ref === "string" && /^TM-[A-Z0-9-]{4,20}$/.test(ref) ? ref : undefined;
  const share = reference ? whatsappUrl({ kind: "enquiry", reference }) : whatsappUrl({ kind: "general" });
  return (
    <>
      <Navigation tone="paper" />
      <main id="main" className="not-found-page page-width">
        <span className="eyebrow">THANK YOU{reference ? ` · REFERENCE ${reference}` : ""}</span>
        <h1>
          Your enquiry
          <br />
          <em>is with us.</em>
        </h1>
        <p>
          Our team will review your request and get back to you with questions or a complete quotation
          before any payment. Prefer to talk now? Call us on{" "}
          <a href={brand.phoneHref}>{brand.phone}</a>.
        </p>
        <div className="cat-band-actions">
          <Link href="/journeys" className="button button-clay" style={{ color: "var(--paper)" }}>
            Keep exploring <ArrowUpRight size={18} />
          </Link>
          <a className="cat-whatsapp" href={share} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={19} /> WhatsApp us
          </a>
          <a className="cat-whatsapp" href={brand.phoneHref}>
            <Phone size={18} aria-hidden="true" /> Call us
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
