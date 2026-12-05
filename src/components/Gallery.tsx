"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { MaskText, Reveal } from "@/components/ui/motion";
import { Instagram, Spark } from "@/components/ui/icons";
import { contact, gallery } from "@/data/site";

/**
 * Desktop: the section pins and vertical scroll moves the photo strip sideways.
 * Mobile: a native swipeable row with snap points.
 */
export default function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  // how far the strip must travel so the last card ends inside the screen
  const [distance, setDistance] = useState(0);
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
      <section className="py-28 lg:hidden">
        {header}
        <div
          className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:px-8"
          data-lenis-prevent
        >
          {gallery.map(card)}
        </div>
      </section>
    </div>
  );
}
