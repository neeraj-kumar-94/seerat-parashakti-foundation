import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import SmoothScroll from "@/components/providers/SmoothScroll";
import { IntroProvider } from "@/components/providers/Intro";
import { INTRO_KEY } from "@/components/providers/intro-key";
import Preloader from "@/components/Preloader";
import "./globals.css";

const display = Fraunces({
  variable: "--font-display-src",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["SOFT", "opsz"],
});

const body = Plus_Jakarta_Sans({
  variable: "--font-body-src",
  subsets: ["latin"],
});

// Share previews need an absolute image URL. Set NEXT_PUBLIC_SITE_URL to the
// live domain (e.g. https://example.org); without it Next falls back to the
// Vercel production URL, or localhost in dev.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: "Seerat Parashakti Foundation — For Rights, For Justice, For Change",
  description:
    "Seerat Parashakti Foundation is an NGO empowering women and children through free legal aid, awareness campaigns, and community outreach across India.",
  keywords: [
    "NGO",
    "women empowerment",
    "children welfare",
    "legal aid",
    "India",
    "Seerat Parashakti Foundation",
    "Rohtak",
    "Haryana",
  ],
  openGraph: {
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
    </html>
  );
}
