"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { MaskText, Reveal } from "@/components/ui/motion";
import { Instagram, Spark } from "@/components/ui/icons";
import { founders } from "@/data/site";
import { haptic } from "@/lib/touch";

export default function Founders() {
  // phones: tap a portrait to flip its bio up (desktop uses hover)
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="founders" className="bg-paper-deep py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <Reveal>
              <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.25em] text-primary uppercase">
                <Spark className="h-4 w-4" /> Our team
              </p>
            </Reveal>
            <h2 className="mt-6 font-display text-[clamp(2.5rem,6vw,5rem)] leading-[1] font-light tracking-[-0.03em] text-ink">
              <MaskText
                segments={[
                  { text: "Meet the" },
                  { text: "founders.", className: "italic text-primary" },
                ]}
              />
            </h2>
          </div>
          <Reveal className="max-w-md text-lg text-ink-soft lg:justify-self-end">
            Three women united by a shared vision of justice, equality, and
            empowerment for all.
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-8 md:grid-cols-3">
          {founders.map((f, i) => (
            <Reveal as="li" key={f.name} delay={i * 0.12} className={i === 1 ? "md:mt-16" : ""}>
              <article className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-line">
                  <Image
                    src={f.photo}
                    alt={`Portrait of ${f.name}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover object-top grayscale-[35%] transition-all duration-[1.2s] ease-out-expo group-hover:scale-105 group-hover:grayscale-0"
                  />
                  {/* bio slides up on hover (desktop) or on tap (phones) */}
                  <div
                    className={`pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-primary-dark/95 via-primary/70 to-transparent p-6 text-white transition-opacity duration-500 md:group-hover:opacity-100 md:group-focus-within:opacity-100 ${
                      open === i ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <p
                      className={`text-[15px] leading-relaxed transition-transform duration-700 ease-out-expo md:text-sm md:group-hover:translate-y-0 ${
                        open === i ? "translate-y-0" : "translate-y-6"
                      }`}
                    >
                      {f.bio}
                    </p>
                  </div>

                  {/* phones: the whole portrait is a toggle */}
                  <button
                    type="button"
                    aria-expanded={open === i}
                    aria-label={`${open === i ? "Hide" : "Read"} ${f.name}'s story`}
                    onClick={() => {
                      haptic();
                      setOpen(open === i ? null : i);
                    }}
                    className="absolute inset-0 md:hidden"
                  />
                  <AnimatePresence>
                    {open !== i && (
                      <motion.span
                        aria-hidden
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white/90 px-3.5 py-2 text-xs font-semibold text-ink shadow-lg backdrop-blur md:hidden"
                      >
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inset-0 animate-ping rounded-full bg-primary/60" />
                          <span className="relative h-2 w-2 rounded-full bg-primary" />
                        </span>
                        Tap to read her story
                      </motion.span>
                    )}
                  </AnimatePresence>
                  <a
                    href={f.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${f.name} on Instagram`}
                    className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-ink backdrop-blur transition-colors hover:bg-primary hover:text-white"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                </div>

                <div className="mt-6">
                  <h3 className="font-display text-2xl text-ink">{f.name}</h3>
                  <p className="mt-1 text-sm font-medium text-primary">{f.role}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {f.credentials.map((c) => (
                      <li
                        key={c}
                        className="rounded-full border border-line px-3 py-1 text-xs font-medium text-ink-soft"
                      >
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
