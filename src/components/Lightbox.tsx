"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useAnimate, type PanInfo } from "motion/react";
import { useLenis } from "lenis/react";
import { EASE } from "@/components/ui/motion";
import { haptic } from "@/lib/touch";

export type LightboxItem = {
  src: string;
  alt: string;
  title: string;
  caption: string;
};

/**
 * Full-screen photo viewer. It grows out of the card that was clicked,
 * then arrows, arrow keys or a sideways swipe move between photos.
 * Esc, the close button, a tap on the backdrop or a downward swipe close it.
 */
export default function Lightbox({
  items,
  index,
  origin,
  onIndex,
  onClose,
}: {
  items: readonly LightboxItem[];
  index: number | null;
  /** where the clicked card sits on screen, so the photo can grow from it */
  origin: DOMRect | null;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  // the portal needs document.body, which only exists in the browser
  const mounted = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {index !== null && (
        <Viewer
          key="lightbox"
          items={items}
          index={index}
          origin={origin}
          onIndex={onIndex}
          onClose={onClose}
        />
      )}
    </AnimatePresence>,
    document.body,
  );
}

const noop = () => () => {};

function Viewer({
  items,
  index,
  origin,
  onIndex,
  onClose,
}: {
  items: readonly LightboxItem[];
  index: number;
  origin: DOMRect | null;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const lenis = useLenis();
  const total = items.length;
  const item = items[index];
  const [dir, setDir] = useState(0);
  const [stage, animate] = useAnimate();
  const closeRef = useRef<HTMLButtonElement>(null);

  const go = useCallback(
    (step: number) => {
      setDir(step);
      haptic(6);
      onIndex((index + step + total) % total);
    },
    [index, total, onIndex],
  );

  // grow out of the clicked card
  useLayoutEffect(() => {
    const el = stage.current as HTMLElement | null;
    if (!el || !origin) return;
    const box = el.getBoundingClientRect();
    const dx = origin.left + origin.width / 2 - (box.left + box.width / 2);
    const dy = origin.top + origin.height / 2 - (box.top + box.height / 2);
    const s = Math.min(origin.width / box.width, origin.height / box.height);
    animate(
      el,
      { x: [dx, 0], y: [dy, 0], scale: [s, 1], opacity: [0.4, 1] },
      { duration: 0.6, ease: EASE },
    );
    // only on open
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // freeze the page behind, take focus, and give it back on close
  useEffect(() => {
    const before = document.activeElement as HTMLElement | null;
    lenis?.stop();
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      lenis?.start();
      html.style.overflow = prev;
      before?.focus({ preventScroll: true });
    };
  }, [lenis]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [go, onClose]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const { offset, velocity } = info;
    if (Math.abs(offset.y) > Math.abs(offset.x)) {
      if (offset.y > 110 || velocity.y > 600) onClose();
      return;
    }
    if (offset.x < -70 || velocity.x < -450) go(1);
    else if (offset.x > 70 || velocity.x > 450) go(-1);
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${total}: ${item.title}`}
      data-lenis-prevent
      className="fixed inset-0 z-[90] flex flex-col overscroll-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35, ease: EASE }}
    >
      {/* backdrop: tap to close */}
      <div
        aria-hidden
        onClick={onClose}
        className="absolute inset-0 bg-night/92 backdrop-blur-xl"
      />

      {/* top bar */}
      <div className="pointer-events-none relative z-10 flex items-center justify-between px-5 pt-[max(1.25rem,env(safe-area-inset-top))] sm:px-8">
        <p className="font-display text-sm text-white/70 tabular-nums">
          <span className="text-white">{String(index + 1).padStart(2, "0")}</span>
          {" / "}
          {String(total).padStart(2, "0")}
        </p>
        <button
          ref={closeRef}
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/15 transition hover:bg-white/20 active:scale-90"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>

      {/* photo */}
      <div className="pointer-events-none relative flex min-h-0 flex-1 items-center justify-center px-4 py-4 sm:px-24">
        <motion.div
          ref={stage}
          exit={{ scale: 0.92, opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE }}
          className="relative h-full max-h-[78svh] w-full max-w-5xl"
        >
          <AnimatePresence initial={false} custom={dir} mode="popLayout">
            <motion.div
              key={index}
              custom={dir}
              variants={{
                enter: (d: number) => ({ x: d * 80, opacity: 0, scale: 0.96 }),
                show: { x: 0, opacity: 1, scale: 1 },
                leave: (d: number) => ({ x: d * -80, opacity: 0, scale: 0.96 }),
              }}
              initial="enter"
              animate="show"
              exit="leave"
              transition={{ duration: 0.45, ease: EASE }}
              drag
              dragSnapToOrigin
              dragElastic={0.5}
              dragMomentum={false}
              onDragEnd={onDragEnd}
              className="pointer-events-auto absolute inset-0 cursor-grab touch-none active:cursor-grabbing"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 64rem"
                draggable={false}
                className="object-contain select-none"
                priority
              />
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* arrows (desktop) */}
        <Arrow side="left" onClick={() => go(-1)} />
        <Arrow side="right" onClick={() => go(1)} />
      </div>

      {/* caption, centred under the photo (on phones the arrows sit either side) */}
      <div className="pointer-events-none relative z-10 px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-8">
        <div className="mx-auto flex max-w-3xl items-center justify-center gap-3">
          <div className="pointer-events-auto shrink-0 sm:hidden">
            <ArrowButton label="Previous photo" onClick={() => go(-1)} flip />
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="min-w-0 flex-1 text-center text-white"
            >
              <p className="font-display text-2xl sm:text-3xl">{item.title}</p>
              <p className="mt-1 text-sm text-white/70 sm:text-base">{item.caption}</p>
            </motion.div>
          </AnimatePresence>
          <div className="pointer-events-auto shrink-0 sm:hidden">
            <ArrowButton label="Next photo" onClick={() => go(1)} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function Arrow({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  return (
    <div
      className={`pointer-events-auto absolute top-1/2 hidden -translate-y-1/2 sm:block ${
        side === "left" ? "left-6" : "right-6"
      }`}
    >
      <ArrowButton
        label={side === "left" ? "Previous photo" : "Next photo"}
        onClick={onClick}
        flip={side === "left"}
        large
      />
    </div>
  );
}

function ArrowButton({
  label,
  onClick,
  flip,
  large,
}: {
  label: string;
  onClick: () => void;
  flip?: boolean;
  large?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`group flex items-center justify-center rounded-full bg-white/10 text-white ring-1 ring-white/15 backdrop-blur transition hover:bg-white hover:text-night active:scale-90 ${
        large ? "h-14 w-14" : "h-11 w-11"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        className={`h-5 w-5 transition-transform duration-300 ${
          flip ? "rotate-180 group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5"
        }`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </button>
  );
}
