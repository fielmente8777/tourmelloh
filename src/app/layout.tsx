import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { SITE_URL, agencyLd, brand, isProduction } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { InterfaceInteractions } from "@/components/interface-interactions";
import { PhotoInteractions } from "@/components/photo-interactions";
import { ContactDock } from "@/components/contact-dock";
import { WhatsAppStep } from "@/components/whatsapp-step";
import { WishlistProvider } from "@/components/wishlist/provider";
import { buildCatalogIndex } from "@/lib/catalog-index";
import "./globals.css";

const newsreader = localFont({
  src: [
    {
      path: "../../public/fonts/newsreader-400-opsz-normal.woff2",
      style: "normal",
      weight: "400",
    },
    {
      path: "../../public/fonts/newsreader-400-opsz-italic.woff2",
      style: "italic",
      weight: "400",
    },
  ],
  variable: "--font-editorial",
  display: "swap",
});
const instrument = localFont({
  src: "../../node_modules/@fontsource-variable/instrument-sans/files/instrument-sans-latin-standard-normal.woff2",
  variable: "--font-interface",
  weight: "400 700",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Tourmelloh | Your Travel Destination Partner in Varanasi",
  description: brand.line,
  applicationName: brand.name,
  robots: isProduction ? { index: true, follow: true } : { index: false, follow: false },
  icons: { icon: [{ url: "/brand/tourmelloh-icon.svg", type: "image/svg+xml" }, { url: "/brand/tourmelloh-icon-32.png", sizes: "32x32", type: "image/png" }], apple: "/brand/tourmelloh-icon-180.png" },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || "EKuGJfYhAtaTjx7a_fxlbAmJYUUz_QheTj3w0iG0ZoQ",
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
};

export const viewport: Viewport = { themeColor: "#f6f1e7" };

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: brand.name,
  url: SITE_URL,
  publisher: { "@id": `${SITE_URL}/#agency` },
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/search?q={search_term_string}` },
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${newsreader.variable} ${instrument.variable}`}>
      <head>
        {/* Google Tag Manager */}
        <script
          id="gtm-init"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-KLH7D3W6');`,
          }}
        />
        {/* Google Analytics 4 */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-02LPXMVZX9" />
        <script
          id="ga4-init"
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-02LPXMVZX9');`,
          }}
        />
        <JsonLd data={[agencyLd, websiteLd]} />
      </head>
      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KLH7D3W6"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <WishlistProvider index={buildCatalogIndex()}>
          {children}
          <ContactDock />
          <WhatsAppStep />
        </WishlistProvider>
        <InterfaceInteractions />
        <PhotoInteractions />
        {/* Eazbot chatbot (default right side; WhatsApp is on the left) */}
        <Script id="eazbot-config" strategy="afterInteractive">
          {`
            window.eazbotConfig = {
              ndid: "312f074f-2e8a-4de7-99a7-2cc93acd0293",
              hid: "60318657",
            };
          `}
        </Script>
        <Script src="https://cb-script.dyq28lyxrazm2.amplifyapp.com/widget/lead-chatbot.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
