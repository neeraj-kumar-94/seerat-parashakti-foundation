"use client";

import Image from "next/image";
import { useState } from "react";
import { Reveal, ScrollHighlight } from "@/components/ui/motion";
import { Spark } from "@/components/ui/icons";
import { pillars } from "@/data/site";
import { haptic } from "@/lib/touch";

export default function About() {
  const [active, setActive] = useState(0);

  const open = (i: number) => {
    if (i === active) return;
    setActive(i);
    haptic(6);
  };

  return (
    <section id="about" className="relative py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.25em] text-primary uppercase">
            <Spark className="h-4 w-4" /> About us
          </p>
        </Reveal>

        <div className="mt-6 grid gap-6 sm:mt-8 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-20">
          <Reveal>
            <h2 className="font-display text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.05] font-light tracking-tight text-ink">
              Four ways we stand <br className="hidden sm:block" />
              <em className="text-primary">with them.</em>
            </h2>
          </Reveal>
          {/* the founding statement, lighting up word by word as it scrolls in */}
          <ScrollHighlight
            className="max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl"
            text="Seerat Parashakti Foundation is a non-governmental organisation founded in 2025, committed to creating a just and equitable society — where every woman and child has access to their fundamental rights, legal protection, and opportunities for growth."
          />
        </div>

        {/* one photo panel per pillar: hover (or tap) one and it opens wide.
            On phones they stack and open downwards like an accordion. */}
        <Reveal y={30}>
          <ol className="mt-10 flex flex-col gap-3 sm:mt-12 lg:h-[clamp(26rem,62svh,34rem)] lg:flex-row lg:gap-4">
            {pillars.map((p, i) => {
              const on = i === active;
              return (
                <li
                  key={p.title}
                  data-on={on}
                  onPointerEnter={(e) => e.pointerType === "mouse" && open(i)}
                  className="group/panel relative h-[5.5rem] overflow-hidden rounded-[1.5rem] bg-night transition-all duration-700 ease-out-expo data-[on=true]:h-[clamp(22rem,62svh,28rem)] lg:h-auto lg:flex-1 lg:rounded-[1.75rem] lg:data-[on=true]:h-auto lg:data-[on=true]:flex-[3.2]"
                >
                  <Image
                    src={p.photo.src}
                    alt={p.photo.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className={`object-cover transition-transform duration-[1200ms] ease-out-expo group-data-[on=true]/panel:scale-105 ${
                      "focus" in p.photo ? p.photo.focus : ""
                    }`}
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/45 to-night/10 transition-opacity duration-700 group-data-[on=true]/panel:via-night/25"
                  />

                  <button
                    type="button"
                    aria-expanded={on}
                    onClick={() => open(i)}
                    className="absolute inset-0 z-10 cursor-pointer rounded-[inherit] text-left focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white"
                  >
                    <span className="sr-only">{p.title}</span>
                  </button>

                  {/* plus / close chip */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute top-1/2 right-4 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-night transition-all duration-500 ease-out-expo group-data-[on=true]/panel:top-4 group-data-[on=true]/panel:translate-y-0 group-data-[on=true]/panel:rotate-45 group-data-[on=true]/panel:bg-primary group-data-[on=true]/panel:text-white lg:top-5 lg:right-5 lg:translate-y-0 lg:group-data-[on=true]/panel:top-5"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>

                  {/* closed on desktop: the title runs up the narrow panel */}
                  <p
                    aria-hidden
                    className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 rotate-180 font-display text-2xl whitespace-nowrap text-white transition-opacity duration-300 [writing-mode:vertical-rl] lg:block lg:group-data-[on=true]/panel:opacity-0"
                  >
                    {p.title}
                  </p>

                  <div className="pointer-events-none absolute inset-x-5 bottom-5 text-white transition-opacity duration-300 sm:inset-x-7 sm:bottom-7 max-lg:group-data-[on=false]/panel:top-0 max-lg:group-data-[on=false]/panel:bottom-0 max-lg:group-data-[on=false]/panel:flex max-lg:group-data-[on=false]/panel:items-center lg:opacity-0 lg:group-data-[on=true]/panel:opacity-100 lg:group-data-[on=true]/panel:delay-300">
                    <div className="max-w-md pr-14 lg:pr-0">
                      <span className="font-display text-sm text-white/70 italic">
                        0{i + 1}
                      </span>
                      <h3 className="font-display text-[1.35rem] leading-tight font-normal whitespace-nowrap sm:text-3xl">
                        {p.title}
                      </h3>
                      <p className="mt-0 max-h-0 overflow-hidden text-[0.95rem] leading-relaxed text-white/80 opacity-0 transition-all duration-500 ease-out-expo group-data-[on=true]/panel:mt-2 group-data-[on=true]/panel:max-h-40 group-data-[on=true]/panel:opacity-100 group-data-[on=true]/panel:delay-200">
                        {p.desc}
                      </p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
