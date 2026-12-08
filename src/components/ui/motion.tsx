"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  type MotionValue,
  useTransform,
} from "motion/react";
import { createContext, useContext, useEffect, useRef } from "react";

export const EASE = [0.16, 1, 0.3, 1] as const;

/** Fade + rise into view once. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "p" | "span";
}) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </Tag>
  );
}

/**
 * Splits text into words that slide up from behind a mask.
 * Segments let parts of a headline be styled (italic, colour).
 */
export function MaskText({
  segments,
  className,
  delay = 0,
  stagger = 0.06,
  immediate = false,
  play = true,
}: {
  segments: { text: string; className?: string; br?: boolean }[];
  className?: string;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
  /** With `immediate`, hold the animation until this turns true. */
  play?: boolean;
}) {
  let i = 0;
  const viewProps = immediate
    ? { animate: play ? "show" : "hidden" }
    : { whileInView: "show", viewport: { once: true, margin: "0px 0px -10% 0px" } };

  return (
    <motion.span
      className={className}
      initial="hidden"
      {...viewProps}
      aria-label={segments.map((s) => s.text).join(" ")}
    >
      {segments.map((seg, s) => (
        <span key={s} aria-hidden>
          {seg.text.split(" ").map((word, w) => {
            const index = i++;
            return (
              <span
                key={w}
                className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom"
              >
                <motion.span
                  className={`inline-block ${seg.className ?? ""}`}
                  variants={{
                    hidden: { y: "110%", rotate: 4 },
                    show: {
                      y: "0%",
                      rotate: 0,
                      transition: {
                        duration: 1,
                        ease: EASE,
                        delay: delay + index * stagger,
                      },
                    },
                  }}
                >
                  {word}
                </motion.span>
                {" "}
              </span>
            );
          })}
          {seg.br && <br />}
        </span>
      ))}
    </motion.span>
  );
}

/** Lets a group of counters start together once the group is on screen. */
const CountStart = createContext<boolean | null>(null);

export function CountGroup({
  children,
  className,
  amount = 0.5,
}: {
  children: React.ReactNode;
  className?: string;
  /** Share of the group that must be visible before counting starts. */
  amount?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount });
  return (
    <div ref={ref} className={className}>
      <CountStart.Provider value={inView}>{children}</CountStart.Provider>
    </div>
  );
}

/**
 * Number that counts up from 0. Inside a CountGroup it starts with the
 * group; on its own it starts when the number itself is fully visible.
 */
export function Counter({
  value,
  suffix = "",
  duration = 2.2,
}: {
  value: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const selfInView = useInView(ref, { once: true, amount: 1 });
  const groupStarted = useContext(CountStart);
  const inView = groupStarted ?? selfInView;
  const reduce = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node || !inView) return;
    if (reduce) {
      node.textContent = `${value}${suffix}`;
      return;
    }
    const controls = animate(0, value, {
      duration,
      ease: EASE,
      onUpdate: (v) => {
        node.textContent = `${Math.round(v)}${suffix}`;
      },
    });
    return () => controls.stop();
  }, [inView, value, suffix, duration, reduce]);

  return (
    <span ref={ref} className="tabular-nums" aria-label={`${value}${suffix}`}>
      0{suffix}
    </span>
  );
}

/**
 * Circular progress ring that fills from empty to full on the same timing
 * as Counter, so it reads as the number "filling up". Put it next to a
 * Counter inside the same CountGroup; children sit in the middle.
 */
export function CountRing({
  children,
  className,
  duration = 2.2,
}: {
  children?: React.ReactNode;
  className?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const selfInView = useInView(ref, { once: true, amount: 1 });
  const groupStarted = useContext(CountStart);
  const inView = groupStarted ?? selfInView;
  const reduce = useReducedMotion();
  const progress = useMotionValue(0);
  // a round cap shows a dot even at zero length, so hide it until it moves
  const shown = useTransform(progress, [0, 0.01], [0, 1]);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      progress.set(1);
      return;
    }
    const controls = animate(progress, 1, { duration, ease: EASE });
    return () => controls.stop();
  }, [inView, duration, reduce, progress]);

  return (
    <span ref={ref} aria-hidden className={`relative grid place-items-center ${className ?? ""}`}>
      <svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full -rotate-90">
        <circle cx="32" cy="32" r="27" fill="none" stroke="var(--blush)" strokeWidth="9" />
        <motion.circle
          cx="32"
          cy="32"
          r="27"
          fill="none"
          stroke="var(--primary)"
          strokeWidth="9"
          strokeLinecap="round"
          style={{ pathLength: progress, opacity: shown }}
        />
      </svg>
      <span className="relative">{children}</span>
    </span>
  );
}

/** Element that leans toward the pointer while hovered. */
export function Magnetic({
  children,
  strength = 0.3,
  className,
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 200, damping: 15, mass: 0.4 });

  return (
    <motion.div
      ref={ref}
      className={`inline-block ${className ?? ""}`}
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/** Words of a paragraph light up one by one as it scrolls through. */
export function ScrollHighlight({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");
  const progress = useScrollProgress(ref);

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <Word
          key={i}
          progress={progress}
          range={[i / words.length, (i + 1) / words.length]}
        >
          {word}
        </Word>
      ))}
    </p>
  );
}

function useScrollProgress(ref: React.RefObject<HTMLElement | null>) {
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });
  return scrollYProgress;
}

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {children}{" "}
    </motion.span>
  );
}
