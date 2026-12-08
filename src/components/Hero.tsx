"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { EASE, Magnetic, MaskText } from "@/components/ui/motion";
import { ArrowUpRight, Spark } from "@/components/ui/icons";
import { useIntro } from "@/components/providers/Intro";
import HeroCollage from "@/components/HeroCollage";

// Numbers float on the photo pile as small cards
const heroStats = [
  {
    number: "500+",
    label: "Lives impacted",
    icon: "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z",
    className: "bottom-[10%] left-0 lg:-left-[6%]",
    accent: true,
    delay: 1.35,
  },
  {
    number: "15+",
    label: "Schools visited",
    icon: "M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z",
    className: "top-[6%] right-0 lg:-right-[3%]",
    delay: 1.5,
  },
  {
    number: "10+",
    label: "Campaigns",
    icon: "M18 11v2h4v-2h-4zm-2 6.61c.96.71 2.21 1.65 3.2 2.39.4-.53.8-1.07 1.2-1.6-.99-.74-2.24-1.68-3.2-2.4-.4.54-.8 1.08-1.2 1.61zM20.4 5.6c-.4-.53-.8-1.07-1.2-1.6-.99.74-2.24 1.68-3.2 2.4.4.53.8 1.07 1.2 1.6.96-.72 2.21-1.65 3.2-2.4zM4 9c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2h1v4h2v-4h1l5 3V6L8 9H4zm11.5 3c0-1.33-.58-2.53-1.5-3.35v6.69c.92-.81 1.5-2.01 1.5-3.34z",
    className: "-top-[2%] left-[4%]",
    delay: 1.65,
  },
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
      className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 lg:flex lg:min-h-[100svh] lg:items-center lg:pt-[clamp(6rem,13svh,9rem)] lg:pb-[clamp(2.5rem,7svh,5rem)]"
    >
      {/* soft colour wash */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_85%_20%,var(--blush)_0%,transparent_70%),radial-gradient(40%_40%_at_10%_90%,#fff1e6_0%,transparent_70%)]"
      />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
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

          <h1 className="mt-7 font-display text-[clamp(3rem,8vw,6.75rem)] leading-[0.95] lg:mt-[3.5svh] lg:text-[min(7.25rem,7.2vw,14.5svh)] font-light tracking-[-0.035em] text-ink">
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
            className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft lg:mt-[4svh]"
          >
            Seerat Parashakti Foundation is dedicated to empowering women and
            children through free legal aid, awareness campaigns, and grassroots
            community action across India.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.9, ease: EASE, delay: 1.05 }}
            className="mt-10 flex flex-wrap items-center gap-3 lg:mt-[4.5svh]"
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

          {/* phones and tablets: numbers as a row (desktop floats them on the photos) */}
          <motion.dl
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : undefined}
            transition={{ duration: 1, delay: 1.3 }}
            className="mt-14 grid max-w-lg grid-cols-3 divide-x divide-line border-t border-line pt-6 lg:hidden"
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
            className="absolute top-0 right-[6%] z-20 flex h-28 w-28 items-center justify-center lg:-top-[7%] lg:right-auto lg:left-[35%]"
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

          {heroStats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 14, scale: 0.9 }}
              animate={ready ? { opacity: 1, y: 0, scale: 1 } : undefined}
              transition={{ duration: 0.8, ease: EASE, delay: s.delay }}
              className={`pointer-events-none absolute z-[35] hidden lg:block ${s.className}`}
            >
              <div
                style={{ animationDelay: `${-i * 1.6}s` }}
                className="flex animate-[bob_5s_ease-in-out_infinite] items-center gap-2.5 rounded-2xl bg-white py-2.5 pr-4 pl-2.5 shadow-[0_20px_40px_-20px_rgba(29,20,32,0.45)] motion-reduce:animate-none sm:gap-3 sm:py-3 sm:pr-5 sm:pl-3"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-blush text-primary sm:h-9 sm:w-9">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                    <path d={s.icon} />
                  </svg>
                </span>
                <div>
                  <p className={`font-display text-2xl leading-none font-medium sm:text-[1.7rem] ${s.accent ? "text-primary" : "text-ink"}`}>
                    {s.number}
                  </p>
                  <p className="mt-0.5 text-[0.68rem] text-muted sm:text-xs">{s.label}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </HeroCollage>
      </div>

      {/* scroll cue: a mouse outline whose wheel keeps rolling down */}
      <motion.a
        href="#about"
        aria-label="Scroll to About"
        style={{ opacity: fade }}
        initial={{ y: 12 }}
        animate={ready ? { y: 0 } : undefined}
        transition={{ duration: 1, ease: EASE, delay: 1.8 }}
        className="group absolute bottom-[clamp(1rem,3svh,2rem)] left-1/2 hidden -translate-x-1/2 rounded-full p-2 lg:flex"
      >
        <span className="relative flex h-11 w-7 justify-center rounded-full bg-white/50 ring-1 ring-ink/20 backdrop-blur transition-all duration-500 group-hover:bg-white group-hover:ring-primary/60">
          <span className="mt-2 h-2 w-1 animate-scroll-wheel rounded-full bg-primary motion-reduce:animate-none" />
        </span>
      </motion.a>
    </section>
  );
}
