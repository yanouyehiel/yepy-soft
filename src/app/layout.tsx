import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CursorGlow from "@/components/CursorGlow";
import Animations from "@/components/Animations";
import { site } from "@/data/site";
import "./globals.css";

const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

const description =
  "Portfolio de Yehiel YANOU : plateformes web et SaaS, applications mobiles, fintech et DevOps (Spring Boot, Node.js, Next.js, React Native).";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Yehiel YANOU — Développeur Full-Stack & Consultant IT",
    template: "%s · Yehiel YANOU",
  },
  description,
  alternates: { canonical: "/" },
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: site.brand,
    title: "Yehiel YANOU — Développeur Full-Stack & Consultant IT",
    description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#06070b",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.title,
  email: `mailto:${site.email}`,
  telephone: site.phone,
  url: site.url,
  sameAs: [site.linkedin],
  address: { "@type": "PostalAddress", addressCountry: "CM" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${grotesk.variable} ${mono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <CursorGlow />
        <Animations />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
