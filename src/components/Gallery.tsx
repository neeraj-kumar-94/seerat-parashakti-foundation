"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { EASE, MaskText, Reveal } from "@/components/ui/motion";
import { Instagram, Spark } from "@/components/ui/icons";
import { contact, gallery } from "@/data/site";
import { haptic } from "@/lib/touch";
import Lightbox from "@/components/Lightbox";

/**
 * Desktop: the section pins and vertical scroll moves the photo strip sideways.
 * Mobile: a native swipeable row with snap points; the card in the middle
 * stays full size while its neighbours shrink and dim, with dots below.
 * Clicking a photo opens it full screen (on phones, tapping a side card
 * first brings it to the middle).
 */
export default function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  // how far the strip must travel so the last card ends inside the screen
  const [distance, setDistance] = useState(0);
  const rowRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const currentRef = useRef(0);
  const [open, setOpen] = useState<number | null>(null);
  const [origin, setOrigin] = useState<DOMRect | null>(null);

  const openAt = (i: number, el: HTMLElement) => {
    // phones: a side card comes to the middle first; tap again to open
    if (rowRef.current?.contains(el) && i !== currentRef.current) {
      goTo(i);
      return;
    }
    haptic(8);
    setOrigin(el.getBoundingClientRect());
    setOpen(i);
  };

  // phones: scale/dim each card by its distance from the row's centre
  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    let raf = 0;
    const paint = () => {
      raf = 0;
      const mid = row.scrollLeft + row.clientWidth / 2;
      let best = 0;
      let bestD = Infinity;
      [...row.children].forEach((el, i) => {
        const card = el as HTMLElement;
        const centre = card.offsetLeft + card.offsetWidth / 2;
        const d = Math.min(1, Math.abs(centre - mid) / card.offsetWidth);
        card.style.transform = `scale(${1 - d * 0.1})`;
        card.style.opacity = String(1 - d * 0.45);
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      });
      if (currentRef.current !== best) {
        currentRef.current = best;
        haptic(5);
        setCurrent(best);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    onScroll();
    row.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      row.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const goTo = (i: number) => {
    const row = rowRef.current;
    const card = row?.children[i] as HTMLElement | undefined;
    if (!row || !card) return;
    row.scrollTo({ left: card.offsetLeft - (row.clientWidth - card.offsetWidth) / 2, behavior: "smooth" });
  };
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => setDistance(Math.max(0, track.scrollWidth - window.innerWidth + 64));
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });
  const x = useTransform(smooth, [0, 1], [0, -distance]);
  // scroll hint: the count follows the strip; near the end it points on down
  const [atEnd, setAtEnd] = useState(false);
  useMotionValueEvent(scrollYProgress, "change", (v) => setAtEnd(v > 0.97));
  const shown = useTransform(smooth, (v) =>
    String(Math.min(gallery.length, Math.round(v * (gallery.length - 1)) + 1)).padStart(2, "0"),
  );

  const header = (
    <div className="flex flex-col gap-6 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <Reveal>
          <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.25em] text-primary uppercase">
            <Spark className="h-4 w-4" /> Our work
          </p>
        </Reveal>
        <h2 className="mt-6 font-display text-[clamp(2.5rem,6vw,5rem)] leading-[1] font-light tracking-[-0.03em] text-ink">
          <MaskText
            segments={[
              { text: "Moments that" },
              { text: "matter.", className: "italic text-primary" },
            ]}
          />
        </h2>
      </div>
      <a
        href={contact.instagram}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 self-start rounded-full border border-ink/15 px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-primary hover:bg-primary hover:text-white lg:self-auto"
      >
        <Instagram className="h-4 w-4" /> See more on Instagram
      </a>
    </div>
  );

  const card = (item: (typeof gallery)[number], i: number) => (
    <figure
      key={item.title}
      className={`group relative shrink-0 cursor-zoom-in self-start snap-center overflow-hidden rounded-[1.75rem] bg-line ${
        i % 2 ? "lg:mt-12" : ""
      } w-[78vw] sm:w-[48vw] lg:w-[min(26vw,calc(80svh-19rem))] lg:max-w-[380px]`}
    >
      <div className="relative aspect-[4/5]">
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes="(max-width: 640px) 78vw, (max-width: 1024px) 48vw, 30vw"
          className={`object-cover ${"focus" in item ? item.focus : ""} transition-transform duration-[1.2s] ease-out-expo group-hover:scale-110`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/25 via-35% to-transparent to-60%" />
      </div>
      <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white">
        <span className="font-display text-sm italic opacity-70">
          {String(i + 1).padStart(2, "0")}
        </span>
        <p className="font-display text-2xl">{item.title}</p>
        <p className="mt-1 text-sm text-white/75">{item.caption}</p>
      </figcaption>

      {/* hint that the photo opens, shown on hover */}
      <span
        aria-hidden
        className="absolute top-4 right-4 flex h-10 w-10 scale-75 items-center justify-center rounded-full bg-white/90 text-night opacity-0 shadow-lg transition duration-500 ease-out-expo group-hover:scale-100 group-hover:opacity-100"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
        </svg>
      </span>

      {/* the whole card is the button */}
      <button
        type="button"
        aria-label={`Open photo ${i + 1}: ${item.title}`}
        onClick={(e) => openAt(i, e.currentTarget.parentElement as HTMLElement)}
        className="absolute inset-0 rounded-[inherit] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      />
    </figure>
  );

  return (
    <div id="gallery">
      {/* Desktop: pinned horizontal scroll */}
      <section
        ref={ref}
        className="relative hidden bg-paper-deep lg:block"
        // longer strip → longer scroll, so each photo gets the same time on screen
        style={{ height: `${100 + gallery.length * 35}vh` }}
      >
        <div className="sticky top-0 flex h-screen flex-col justify-center gap-[clamp(2rem,5svh,3.5rem)] overflow-hidden pt-20 pb-[5.5rem]">
          <div className="mx-auto w-full max-w-7xl">{header}</div>
          {/* the strip nudges sideways once when it arrives, hinting that it moves */}
          <motion.div
            initial={{ x: 0 }}
            whileInView={{ x: [0, -48, 0] }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.6, ease: EASE, delay: 0.5 }}
          >
            <motion.div ref={trackRef} style={{ x }} className="flex w-max gap-8 pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
              {gallery.map(card)}
            </motion.div>
          </motion.div>

          {/* scroll hint: a dark pill like the header, saying what scrolling does */}
          <div className="pointer-events-none absolute inset-x-0 bottom-[max(1.25rem,3svh)] flex justify-center">
            <div className="relative flex items-center gap-3.5 overflow-hidden rounded-full bg-night py-2 pr-5 pl-2 text-white shadow-[0_20px_40px_-14px_rgba(23,15,25,0.6)]">
              <span aria-hidden className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                <motion.svg
                  viewBox="0 0 24 24"
                  className="h-[18px] w-[18px]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  // ↓ turns into → and back: scroll down, photos go across
                  animate={atEnd ? { rotate: 0 } : { rotate: [0, 0, -90, -90, 0] }}
                  transition={
                    atEnd
                      ? { duration: 0.5, ease: EASE }
                      : { duration: 2.6, ease: EASE, times: [0, 0.3, 0.5, 0.8, 1], repeat: Infinity }
                  }
                >
                  <path d="M12 5v14M6 13l6 6 6-6" />
                </motion.svg>
              </span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={atEnd ? "end" : "go"}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="text-sm font-medium whitespace-nowrap"
                >
                  {atEnd ? (
                    <>
                      <b className="font-semibold">Keep scrolling</b> — on to the next part
                    </>
                  ) : (
                    <>
                      <b className="font-semibold">Scroll down</b> — the photos slide across
                    </>
                  )}
                </motion.p>
              </AnimatePresence>
              <p className="border-l border-white/15 pl-3.5 font-display text-sm text-white/60 tabular-nums">
                <motion.span className="text-white">{shown}</motion.span>
                {" / "}
                {String(gallery.length).padStart(2, "0")}
              </p>
              <motion.span
                aria-hidden
                style={{ scaleX: smooth }}
                className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-primary"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mobile / tablet: swipe row */}
      <section className="bg-paper-deep py-20 sm:py-28 lg:hidden">
        {header}
        <div
          ref={rowRef}
          className="relative mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-[11vw] pb-4 [scrollbar-width:none] sm:px-[26vw] [&>figure]:transition-[transform,opacity] [&>figure]:duration-200 [&>figure]:ease-out"
        >
          {gallery.map(card)}
        </div>

        {/* position: counter + tappable dots */}
        <div className="mt-6 flex items-center justify-center gap-4 px-5">
          <span className="w-12 text-right font-display text-sm text-ink tabular-nums">
            {String(current + 1).padStart(2, "0")}
          </span>
          <div className="flex items-center gap-1.5">
            {gallery.map((g, i) => (
              <button
                key={g.title}
                type="button"
                aria-label={`Show photo ${i + 1}: ${g.title}`}
                onClick={() => goTo(i)}
                className="flex h-6 items-center"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-500 ease-out-expo ${
                    i === current ? "w-6 bg-primary" : "w-1.5 bg-ink/15"
                  }`}
                />
              </button>
            ))}
          </div>
          <span className="w-12 font-display text-sm text-muted tabular-nums">
            {String(gallery.length).padStart(2, "0")}
          </span>
        </div>
      </section>

      <Lightbox
        items={gallery}
        index={open}
        origin={origin}
        onIndex={setOpen}
        onClose={() => setOpen(null)}
      />
    </div>
  );
}
