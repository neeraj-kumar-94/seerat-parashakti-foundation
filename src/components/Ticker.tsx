"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { Spark } from "@/components/ui/icons";
import { marqueeWords } from "@/data/site";
import { haptic } from "@/lib/touch";

const LOOP_SECONDS = 45; // one full pass of the words at rest

/**
 * Endless campaign ticker you can grab. It drifts on its own; drag it
 * either way and it follows your finger, then glides on with the speed
 * you let go at and eases back into its drift (now in the direction you
 * threw it). Hovering with a mouse slows it to a stop. Content is
 * duplicated so the loop is seamless.
 */
export default function Ticker() {
  const reduce = useReducedMotion();
  const rowRef = useRef<HTMLUListElement>(null);
  const x = useMotionValue(0);
  const width = useRef(0);

  const dragging = useRef(false);
  const lastX = useRef(0);
  const lastT = useRef(0);
  const fling = useRef(0); // extra speed from a throw, px/s, fades out
  const direction = useRef(-1); // drift direction: -1 left, 1 right
  const pace = useRef(1); // 1 = drifting, 0 = stopped (mouse hover)
  const paceTarget = useRef(1);

  // a quick throw leans the words a little, like they have weight
  const lean = useMotionValue(0);
  const skewX = useTransform(lean, [-3000, 3000], [10, -10], { clamp: true });

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const ro = new ResizeObserver(() => (width.current = row.offsetWidth));
    ro.observe(row);
    return () => ro.disconnect();
  }, []);

  const wrap = (v: number) => {
    const w = width.current;
    if (!w) return v;
    return (((v % w) + w) % w) - w; // keep within (-w, 0]
  };

  useAnimationFrame((_, delta) => {
    const dt = Math.min(delta, 64) / 1000;
    if (dragging.current) return;
    pace.current += (paceTarget.current - pace.current) * Math.min(1, dt * 4);
    const drift = reduce ? 0 : (direction.current * width.current) / LOOP_SECONDS;
    fling.current *= Math.exp(-dt * 2.2);
    if (Math.abs(fling.current) < 1) fling.current = 0;
    const v = drift * pace.current + fling.current;
    x.set(wrap(x.get() + v * dt));
    lean.set(fling.current);
  });

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    dragging.current = true;
    lastX.current = e.clientX;
    lastT.current = e.timeStamp;
    fling.current = 0;
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      // the pointer is already gone; the drag still works without capture
    }
    haptic(6);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    const dx = e.clientX - lastX.current;
    const dt = Math.max(1, e.timeStamp - lastT.current) / 1000;
    lastX.current = e.clientX;
    lastT.current = e.timeStamp;
    x.set(wrap(x.get() + dx));
    // smoothed release speed
    fling.current = fling.current * 0.6 + (dx / dt) * 0.4;
    lean.set(fling.current);
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (!dragging.current) return;
    dragging.current = false;
    // a pause before letting go means no throw
    if (e.timeStamp - lastT.current > 80) fling.current = 0;
    if (Math.abs(fling.current) > 60) direction.current = Math.sign(fling.current);
  };

  const row = (hidden: boolean) => (
    <ul
      ref={hidden ? undefined : rowRef}
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-10 pr-10"
    >
      {marqueeWords.map((word) => (
        <li key={word} className="flex items-center gap-10 whitespace-nowrap">
          <span className="font-display text-3xl font-light italic sm:text-4xl">
            {word}
          </span>
          <Spark className="h-5 w-5 text-gold" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="relative -rotate-2 py-6">
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") paceTarget.current = 0;
        }}
        onPointerLeave={() => (paceTarget.current = 1)}
        className="flex cursor-grab touch-pan-y overflow-hidden bg-primary py-5 text-white shadow-[0_20px_50px_-20px_var(--primary)] select-none active:cursor-grabbing"
      >
        <motion.div style={{ x, skewX }} className="flex w-max will-change-transform">
          {row(false)}
          {row(true)}
        </motion.div>
      </div>
    </div>
  );
}
