import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import { PERSON, STACK } from "@/content/site";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ActionBar from "@/components/ActionBar";
import Preloader from "@/components/Preloader";
import Reveal from "@/components/Reveal";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const TITLE = `${PERSON.name} · Full-stack engineer in Abuja`;
const DESCRIPTION =
  "Full-stack engineer in Abuja. I turn the problem that's frustrating you into clear requirements, UML models and working software: interface, API and database. Also a voice-over artist.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: `%s · ${PERSON.name}` },
  description: DESCRIPTION,
  authors: [{ name: PERSON.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: SITE_URL,
    siteName: "GateWay",
    title: TITLE,
    description: DESCRIPTION,
    images: [{ url: "/opengraph.png", width: 1200, height: 630, alt: PERSON.name }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/opengraph.png"] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f3ee" },
    { media: "(prefers-color-scheme: dark)", color: "#121211" },
  ],
};

const BOOT =
  "try{var d=document.documentElement;d.classList.add('js');if(sessionStorage.getItem('gw-pre'))d.classList.add('seen');else sessionStorage.setItem('gw-pre','1')}catch(e){}";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PERSON.name,
  jobTitle: "Full-stack engineer",
  url: SITE_URL,
  email: `mailto:${PERSON.email}`,
  telephone: `+${PERSON.whatsappIntl}`,
  address: { "@type": "PostalAddress", addressLocality: PERSON.city, addressCountry: "NG" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Nile University of Nigeria" },
  knowsAbout: STACK.flatMap((g) => g.items),
  sameAs: [PERSON.github, PERSON.linkedin],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-NG" className={archivo.variable} suppressHydrationWarning>
      <head>
        {/* Runs before paint: enables scroll reveal and skips the preloader on repeat visits. */}
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      </head>
      <body>
        <Preloader />
        <a href="#main" className="sr-only">Skip to content</a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <ActionBar />
        <Reveal />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
