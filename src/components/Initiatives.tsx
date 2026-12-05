"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useScroll,
  useTransform,
} from "motion/react";
import { EASE, MaskText, Reveal } from "@/components/ui/motion";
import { Spark } from "@/components/ui/icons";
import { initiatives } from "@/data/site";

/**
 * Sticky scroll-story: on large screens the photo panel stays pinned
 * while each initiative scrolls past; the photo cross-fades to match.
 * On phones the cards stack like a deck being dealt: each one pins a
 * little lower than the last and the ones underneath sink back and dim.
 * Every card is sized to fit between the header and the dock, with its
 * text over the photo, so nothing is ever cut off while it is pinned.
 */
export default function Initiatives() {
  const [active, setActive] = useState(0);
  const current = initiatives[active];

  return (
    <section id="initiatives" className="relative bg-paper-deep py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal>
              <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.25em] text-primary uppercase">
                <Spark className="h-4 w-4" /> What we do
              </p>
            </Reveal>
            <h2 className="mt-6 font-display text-[clamp(2.5rem,6vw,5rem)] leading-[1] font-light tracking-[-0.03em] text-ink">
              <MaskText
                segments={[
                  { text: "Six initiatives," },
                  { text: "one" },
                  { text: "promise.", className: "italic text-primary" },
                ]}
              />
            </h2>
          </div>
          <Reveal className="max-w-md text-lg text-ink-soft">
            From legal aid camps to awareness campaigns, we work at the
            grassroots level to create lasting change in the lives of women and
            children.
          </Reveal>
        </div>

        <div className="mt-20 grid gap-16 lg:grid-cols-2">
          {/* pinned photo (desktop) */}
          <div className="hidden lg:block">
            <div className="sticky top-28 h-[calc(100svh-9rem)] max-h-[680px] overflow-hidden rounded-[2rem] bg-night">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={current.title}
                  className="absolute inset-0"
                  initial={{ clipPath: "inset(100% 0% 0% 0%)", scale: 1.15 }}
                  animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 1, ease: EASE }}
                >
                  <Image
                    src={current.photo.src}
                    alt={current.photo.alt}
                    fill
                    sizes="45vw"
                    className={`object-cover ${"focus" in current.photo ? current.photo.focus : ""}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-night/70 via-transparent to-transparent" />
                </motion.div>
              </AnimatePresence>

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-8 text-white">
                <div>
                  <p className="text-xs font-semibold tracking-[0.25em] uppercase opacity-70">
                    {current.tag}
                  </p>
                  <p className="mt-2 font-display text-3xl">{current.title}</p>
                </div>
                <p className="font-display text-6xl font-light tabular-nums">
                  0{active + 1}
                  <span className="text-2xl opacity-50">/0{initiatives.length}</span>
                </p>
              </div>
            </div>
          </div>

          {/* scrolling list */}
          <ol className="flex flex-col gap-6 lg:gap-0">
            {initiatives.map((item, i) => (
              <Step
                key={item.title}
                index={i}
                active={active === i}
                onActive={setActive}
                item={item}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Step({
  item,
  index,
  active,
  onActive,
}: {
  item: (typeof initiatives)[number];
  index: number;
  active: boolean;
  onActive: (i: number) => void;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, onActive, index]);

  // phones: once pinned, the card sinks back and dims while the next one
  // slides up over it (the last card has nothing coming, so it stays put)
  const last = index === initiatives.length - 1;
  const { scrollYProgress: p } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const sink = useTransform(p, [0, 1], [1, last ? 1 : 0.9]);
  const dim = useTransform(p, [0, 1], [0, last ? 0 : 0.5]);

  return (
    <li
      ref={ref}
      style={{ "--stack-top": `${5.25 + index * 0.85}rem` } as React.CSSProperties}
      className="sticky top-[var(--stack-top)] lg:static lg:flex lg:min-h-[70svh] lg:items-center"
    >
      <motion.article
        style={{ "--sink": sink, "--dim": dim } as unknown as React.CSSProperties}
        className={`relative flex h-[clamp(22rem,calc(100svh-var(--stack-top)-6.5rem),36rem)] w-full origin-top flex-col justify-end overflow-hidden rounded-[1.75rem] bg-night shadow-[0_-14px_40px_-22px_rgba(29,20,32,0.45)] [scale:var(--sink)] transition-opacity duration-700 ease-out-expo lg:block lg:h-auto lg:rounded-none lg:bg-transparent lg:shadow-none lg:[scale:1] ${
          active ? "lg:opacity-100" : "lg:opacity-25"
        }`}
      >
        {/* mobile: the photo fills the card, the text sits on a dark fade */}
        <div className="absolute inset-0 lg:hidden">
          <Image
            src={item.photo.src}
            alt={item.photo.alt}
            fill
            sizes="100vw"
            className={`object-cover ${"focus" in item.photo ? item.photo.focus : ""}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-night via-night/80 via-45% to-transparent to-75%" />
        </div>

        <div className="relative p-6 text-white lg:p-0 lg:text-ink">
          <div className="flex items-center gap-3">
            <span className={`h-2.5 w-2.5 rounded-full ${item.tone}`} />
            <span className="text-xs font-semibold tracking-[0.25em] text-white/70 uppercase lg:text-muted">
              {String(index + 1).padStart(2, "0")} — {item.tag}
            </span>
          </div>
          <h3 className="mt-3 font-display text-[1.75rem] leading-tight font-normal sm:text-4xl lg:mt-4 lg:text-5xl">
            {item.title}
          </h3>
          <p className="mt-3 max-w-lg text-[0.95rem] leading-relaxed text-white/80 sm:text-base lg:mt-5 lg:text-lg lg:text-ink-soft">
            {item.description}
          </p>
        </div>

        {/* shade that deepens as the next card covers this one */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-night opacity-[var(--dim)] lg:hidden"
        />
      </motion.article>
    </li>
  );
}
