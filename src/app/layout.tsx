import type { Metadata, Viewport } from "next";
import { siteUrl } from "@/lib/site-url";
import StructuredData from "@/components/StructuredData";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import SmoothScroll from "@/components/providers/SmoothScroll";
import { IntroProvider } from "@/components/providers/Intro";
import { INTRO_KEY } from "@/components/providers/intro-key";
import Preloader from "@/components/Preloader";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

const display = Fraunces({
  variable: "--font-display-src",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "opsz"],
});

// Google Analytics 4 property "SPF Website", made in the foundation's account.
// The ID is public (it's in every page's HTML), so it lives here, not in an env var.
// Only the live site sends data: local dev and Vercel preview builds don't.
const GA_ID = "G-LLT1KMEGDC";
const sendAnalytics = process.env.VERCEL_ENV === "production";

const body = Plus_Jakarta_Sans({
  variable: "--font-body-src",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#e8177f",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Seerat Parashakti Foundation — For Rights, For Justice, For Change",
  description:
    "Seerat Parashakti Foundation is an NGO empowering women and children through free legal aid, awareness campaigns, and community outreach across India.",
  applicationName: "Seerat Parashakti Foundation",
  authors: [{ name: "Seerat Parashakti Foundation" }],
  creator: "Seerat Parashakti Foundation",
  publisher: "Seerat Parashakti Foundation",
  category: "nonprofit",
  keywords: [
    "Seerat Parashakti Foundation",
    "NGO",
    "NGO in Haryana",
    "NGO in Rohtak",
    "free legal aid",
    "free legal aid for women",
    "women empowerment",
    "women's rights",
    "child rights",
    "children welfare",
    "legal awareness",
    "Haryana",
    "Rohtak",
    "India",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    url: "/",
    title: "Seerat Parashakti Foundation",
    description:
      "For Rights, For Justice, For Change — Empowering Women & Children through free legal aid and awareness.",
    type: "website",
    siteName: "Seerat Parashakti Foundation",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Seerat Parashakti Foundation",
    description:
      "For Rights, For Justice, For Change — Empowering Women & Children through free legal aid and awareness.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable}`}
      suppressHydrationWarning
    >
      <body className="grain min-h-full overflow-x-clip">
        <StructuredData />
        {/* Hide the intro before first paint on repeat visits or reduced motion */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("${INTRO_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("intro-done")}catch(e){}`,
          }}
        />
        <style>{`html.intro-done .preloader{display:none}`}</style>
        <noscript>
          <style>{`.preloader{display:none!important}`}</style>
        </noscript>
        <IntroProvider>
          <SmoothScroll>
            <Preloader />
            {children}
          </SmoothScroll>
        </IntroProvider>
      </body>
      {sendAnalytics && <GoogleAnalytics gaId={GA_ID} />}
    </html>
  );
}
