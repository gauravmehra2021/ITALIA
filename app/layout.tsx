import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter, Outfit, Poppins } from "next/font/google"; // Added Google fonts here
import "./globals.css";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import { LanguageProvider } from "./context/LanguageContext";

// Configure Geist Fonts
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Configure Inter and Outfit Fonts (Replacing your manual <link> tags)
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const SITE_URL = "https://sseuropa.com";
const SITE_NAME = "SS Europa";
const SITE_TITLE = "SS Europa | Sostegno e Soluzioni per l'Europa";
const SITE_DESCRIPTION =
  "SS Europa (Sostegno e Soluzioni per l'Europa): partner professionale per immigrazione, fisco, welfare e servizi amministrativi in Italia. Supportiamo individui, famiglie e aziende con competenza certificata e assistenza multilingue.";
const SHARE_IMAGE = { url: "/images/og-image.jpg", width: 1200, height: 630, alt: "SS Europa – Sostegno e Soluzioni per l'Europa" };

// Search engines: who the site belongs to, and its official logo.
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  alternateName: "Sostegno e Soluzioni per l'Europa",
  url: SITE_URL,
  logo: `${SITE_URL}/images/ss-europa-logo.png`,
  email: "Info@sseuropa.com",
};

// All head tags move here for performance and SEO optimization.
// Favicon / icon / Apple icon come from app/favicon.ico, app/icon.png and app/apple-icon.png.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: ["Italia", "lusso", "design", "stile di vita", "Costa Amalfitana", "arte italiana", "Mediterraneo"],
  applicationName: SITE_NAME,
  // Link previews (WhatsApp, Facebook, LinkedIn, X …) show the official logo.
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [SHARE_IMAGE],
  },
  // The site has its own language switcher. Chrome's automatic translation rewrites the page text
  // behind React's back and makes pages crash ("Something went wrong") when they change, e.g. after
  // sending the contact form — so browsers are asked not to translate.
  other: {
    google: "notranslate",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      translate="no"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} ${outfit.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-slate-50" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c") }}
        />
        <LanguageProvider>
          <Header />
          <div className="flex-grow">

            {children}
          </div>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
