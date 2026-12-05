"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { MaskText, Reveal } from "@/components/ui/motion";
import { Instagram, Spark } from "@/components/ui/icons";
import { contact, gallery } from "@/data/site";
import { haptic } from "@/lib/touch";

/**
 * Desktop: the section pins and vertical scroll moves the photo strip sideways.
 * Mobile: a native swipeable row with snap points; the card in the middle
 * stays full size while its neighbours shrink and dim, with dots below.
 */
export default function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  // how far the strip must travel so the last card ends inside the screen
  const [distance, setDistance] = useState(0);
  const rowRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const currentRef = useRef(0);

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
      className={`group relative shrink-0 self-start snap-center overflow-hidden rounded-[1.75rem] bg-paper-deep ${
        i % 2 ? "lg:mt-12" : ""
      } w-[78vw] sm:w-[48vw] lg:w-[min(26vw,52svh)] lg:max-w-[380px]`}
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
    </figure>
  );

  return (
    <div id="gallery">
      {/* Desktop: pinned horizontal scroll */}
      <section
        ref={ref}
        className="relative hidden lg:block"
        // longer strip → longer scroll, so each photo gets the same time on screen
        style={{ height: `${100 + gallery.length * 35}vh` }}
      >
        <div className="sticky top-0 flex h-screen flex-col justify-center gap-14 overflow-hidden">
          <div className="mx-auto w-full max-w-7xl">{header}</div>
          <motion.div ref={trackRef} style={{ x }} className="flex w-max gap-8 pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
            {gallery.map(card)}
          </motion.div>
        </div>
      </section>

      {/* Mobile / tablet: swipe row */}
      <section className="py-20 sm:py-28 lg:hidden">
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
    </div>
  );
}
