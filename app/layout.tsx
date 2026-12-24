import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from "next/font/google";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_TEL,
  COFOUNDER_LINKEDIN_URL,
  COFOUNDER_NAME,
  FOUNDER_LINKEDIN_URL,
  FOUNDER_NAME,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  SOCIAL_LINKS,
  absoluteUrl,
} from "@/lib/site";
import "./globals.css";
import "./site.css";

// Variable fonts: no `weight` list, so Next requests one font file that covers every weight
// (a weight array makes Vercel's build fail with "queries have exactly one entry").
const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Free Office Management App for Small Business | Busiman",
    // Child pages give a short, query-led title; the brand is appended once, here.
    template: "%s | Busiman",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
  },
};

// Organization and WebSite are site-wide facts, so they live in the root layout and are emitted
// once on every page. Page-specific types (SoftwareApplication, FAQPage, BlogPosting, ...) are
// rendered by the pages themselves.
const siteJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": absoluteUrl("/#organization"),
    name: SITE_NAME,
    url: SITE_URL,
    logo: absoluteUrl("/images/logo.png"),
    sameAs: SOCIAL_LINKS.map((l) => l.url),
    founder: [
      { "@type": "Person", name: FOUNDER_NAME, sameAs: [FOUNDER_LINKEDIN_URL] },
      { "@type": "Person", name: COFOUNDER_NAME, sameAs: [COFOUNDER_LINKEDIN_URL] },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      telephone: CONTACT_PHONE_TEL,
      email: CONTACT_EMAIL,
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    url: SITE_URL,
    name: SITE_NAME,
    inLanguage: "en-IN",
    publisher: { "@id": absoluteUrl("/#organization") },
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <JsonLd data={siteJsonLd} />
        {children}
      </body>
    </html>
  );
}
