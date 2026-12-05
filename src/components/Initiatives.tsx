"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { EASE, MaskText, Reveal } from "@/components/ui/motion";
import { Spark } from "@/components/ui/icons";
import { initiatives } from "@/data/site";

/**
 * Sticky scroll-story: on large screens the photo panel stays pinned
 * while each initiative scrolls past; the photo cross-fades to match.
 * On phones the cards simply scroll in one after another: each card is
 * taller than a phone screen, so pinning them would hide their text.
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

  return (
    <motion.li
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, ease: EASE }}
      className="lg:flex lg:min-h-[70svh] lg:items-center"
    >
      <article
        className={`w-full overflow-hidden rounded-[1.75rem] bg-white shadow-[0_18px_40px_-24px_rgba(29,20,32,0.3)] transition-opacity duration-700 ease-out-expo lg:rounded-none lg:bg-transparent lg:shadow-none ${
          active ? "lg:opacity-100" : "lg:opacity-25"
        }`}
      >
        {/* mobile photo: settles from a slight zoom as the card arrives */}
        <div className="relative aspect-[4/3] overflow-hidden lg:hidden">
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.12 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: EASE }}
          >
            <Image
              src={item.photo.src}
              alt={item.photo.alt}
              fill
              sizes="100vw"
              className={`object-cover ${"focus" in item.photo ? item.photo.focus : ""}`}
            />
          </motion.div>
        </div>
        <div className="p-7 lg:p-0">
          <div className="flex items-center gap-3">
            <span className={`h-2.5 w-2.5 rounded-full ${item.tone}`} />
            <span className="text-xs font-semibold tracking-[0.25em] text-muted uppercase">
              {String(index + 1).padStart(2, "0")} — {item.tag}
            </span>
          </div>
          <h3 className="mt-4 font-display text-3xl leading-tight font-normal text-ink sm:text-4xl lg:text-5xl">
            {item.title}
          </h3>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-ink-soft">
            {item.description}
          </p>
        </div>
      </article>
    </motion.li>
  );
}
