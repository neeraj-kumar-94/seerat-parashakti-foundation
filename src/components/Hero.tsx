"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { EASE, Magnetic, MaskText } from "@/components/ui/motion";
import { ArrowDown, ArrowUpRight, Spark } from "@/components/ui/icons";
import { useIntro } from "@/components/providers/Intro";
import HeroCollage from "@/components/HeroCollage";

const heroStats = [
  { number: "500+", label: "Lives impacted" },
  { number: "15+", label: "Schools visited" },
  { number: "10+", label: "Campaigns" },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  // Entrance animations wait for the preloader to lift.
  const { ready } = useIntro();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yBack = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const yMid = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const yFront = useTransform(scrollYProgress, [0, 1], [0, -220]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative isolate overflow-hidden pt-32 pb-16 sm:pt-40 lg:min-h-[100svh] lg:pb-24"
    >
      {/* soft colour wash */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_85%_20%,var(--blush)_0%,transparent_70%),radial-gradient(40%_40%_at_10%_90%,#fff1e6_0%,transparent_70%)]"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
        <motion.div style={{ opacity: fade }}>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white/60 px-4 py-1.5 text-[0.68rem] font-semibold tracking-[0.12em] sm:text-xs sm:tracking-[0.18em] text-ink-soft uppercase backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Empowering communities since 2025
          </motion.p>

          <h1 className="mt-7 font-display text-[clamp(3rem,8vw,6.75rem)] leading-[0.95] font-light tracking-[-0.035em] text-ink">
            <MaskText
              immediate
              play={ready}
              delay={0.2}
              segments={[
                { text: "For" },
                { text: "Rights,", className: "italic text-primary font-normal", br: true },
                { text: "For" },
                { text: "Justice,", className: "italic text-accent font-normal", br: true },
                { text: "For" },
                { text: "Change.", className: "font-medium" },
              ]}
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.9, ease: EASE, delay: 0.9 }}
            className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft"
          >
            Seerat Parashakti Foundation is dedicated to empowering women and
            children through free legal aid, awareness campaigns, and grassroots
            community action across India.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.9, ease: EASE, delay: 1.05 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <a
                href="#initiatives"
                className="group inline-flex items-center gap-3 rounded-full bg-primary py-2 pr-2 pl-7 font-semibold text-white shadow-[0_18px_40px_-14px_var(--primary)] transition-colors hover:bg-primary-dark"
              >
                Our Initiatives
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-primary transition-transform duration-500 ease-out-expo group-hover:rotate-45">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
            </Magnetic>
            <a
              href="#about"
              className="rounded-full px-6 py-4 font-semibold text-ink underline decoration-line decoration-2 underline-offset-8 transition-colors hover:decoration-primary"
            >
              Learn more
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : undefined}
            transition={{ duration: 1, delay: 1.3 }}
            className="mt-14 grid max-w-lg grid-cols-3 divide-x divide-line border-t border-line pt-6"
          >
            {heroStats.map((s) => (
              <div key={s.label} className="px-4 first:pl-0">
                <dt className="text-xs text-muted">{s.label}</dt>
                <dd className="mt-1 font-display text-3xl font-medium text-ink">
                  {s.number}
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Photo collage — hover pulls a photo out of the pile */}
        <HeroCollage ready={ready} parallax={[yBack, yMid, yFront]}>
          {/* floating badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={ready ? { opacity: 1, scale: 1 } : undefined}
            transition={{ duration: 0.8, ease: EASE, delay: 1.2 }}
            className="absolute top-0 right-[6%] z-20 flex h-28 w-28 items-center justify-center"
          >
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-[spin_18s_linear_infinite] motion-reduce:animate-none" aria-hidden>
              <defs>
                <path id="circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
              </defs>
              <text className="fill-ink text-[8.6px] font-semibold tracking-[0.12em] uppercase">
                <textPath href="#circle">For rights • For justice • For change •</textPath>
              </text>
            </svg>
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-white">
              <Spark className="h-6 w-6" />
            </span>
          </motion.div>
        </HeroCollage>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About"
        style={{ opacity: fade }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs font-medium tracking-[0.2em] text-muted uppercase lg:flex"
      >
        Scroll
        <ArrowDown className="h-4 w-4 animate-bounce motion-reduce:animate-none" />
      </motion.a>
    </section>
  );
}
