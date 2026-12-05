import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import About from "@/components/About";
import Initiatives from "@/components/Initiatives";
import Impact from "@/components/Impact";
import Founders from "@/components/Founders";
import FounderQuote from "@/components/FounderQuote";
import Gallery from "@/components/Gallery";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import MobileDock from "@/components/MobileDock";

export default function Home() {
  return (
    <>
      <a
        href="#about"
        className="sr-only z-[70] rounded-full bg-ink px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <Ticker />
        <About />
        <Initiatives />
        <Impact />
        <Founders />
        <FounderQuote />
        <Gallery />
        <CTA />
      </main>
      <Footer />
      <MobileDock />
    </>
  );
}
