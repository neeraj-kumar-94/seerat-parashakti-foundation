"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";

const WORD = "Parashakti";

/**
 * Footer wordmark that writes itself as you reach the end of the page.
 * Scroll drives it: letters rise one after another out of a hidden
 * baseline, landing in magenta and then cooling to the faint watermark
 * tone, so a pink wave runs left → right across the word. Scroll back up
 * and it un-writes. Hovering a letter nudges it up in brand colour.
 */
export default function Wordmark() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });

  return (
    <p
      ref={ref}
      aria-hidden
      className="mt-2 flex justify-center overflow-hidden pt-[0.08em] text-center font-display text-[17vw] lg:text-[min(17vw,9.5rem)] leading-[0.8] font-light tracking-[-0.06em] whitespace-nowrap select-none"
    >
      {WORD.split("").map((ch, i) =>
        reduce ? (
          <span key={i} className="text-ink/[0.06]">
            {ch}
          </span>
        ) : (
          <Letter key={i} ch={ch} i={i} n={WORD.length} progress={progress} />
        ),
      )}
    </p>
  );
}

function Letter({
  ch,
  i,
  n,
  progress,
}: {
  ch: string;
  i: number;
  n: number;
  progress: MotionValue<number>;
}) {
  // each letter gets its own slice of the scroll, overlapping its neighbours
  const start = (i / n) * 0.55;
  const end = start + 0.45;
  const y = useTransform(progress, [start, end], ["105%", "0%"]);
  const rotate = useTransform(progress, [start, end], [12, 0]);
  const color = useTransform(
    progress,
    [start, start + 0.25, Math.min(1, end + 0.2)],
    ["rgba(232,23,127,0.85)", "rgba(240,77,154,0.55)", "rgba(29,20,32,0.06)"],
  );

  return (
    <motion.span style={{ y, rotate, color }} className="inline-block origin-bottom-left">
      {/* hover lives on an inner span so it never fights the scroll values */}
      <span className="inline-block transition-[transform,color] duration-500 ease-out-expo hover:-translate-y-[6%] hover:text-primary/40">
        {ch}
      </span>
    </motion.span>
  );
}
