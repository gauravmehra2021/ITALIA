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

// All head tags move here for performance and SEO optimization
export const metadata: Metadata = {
  title: "L'Eleganza d'Italia | Servizi Internazionali Premium",
  description: "Scopri la bellezza senza tempo, l'artigianato sofisticato e il lusso del design, della cultura e dello stile di vita italiano.",
  keywords: ["Italia", "lusso", "design", "stile di vita", "Costa Amalfitana", "arte italiana", "Mediterraneo"],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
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
