"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { useIntro } from "@/components/providers/Intro";
import { INTRO_KEY } from "@/components/providers/intro-key";
import { EASE } from "@/components/ui/motion";

const words = [
  { text: "Rights", className: "text-primary" },
  { text: "Justice", className: "text-accent" },
  { text: "Change", className: "text-ink not-italic font-medium" },
];

const RING = 2 * Math.PI * 58; // circumference of the progress ring

/**
 * Brand intro, shown once per session:
 * the logo sits inside a ring that fills magenta → orange while a counter
 * runs to 100 and the motto cycles "For Rights / Justice / Change".
 * Then the paper sheet lifts away with a magenta sheet trailing behind it.
 *
 * Skipped for repeat visits in the same session and for "reduce motion"
 * (an inline script in the layout hides it before first paint).
 */
export default function Preloader() {
  const { setReady } = useIntro();
  const lenis = useLenis();
  const [show, setShow] = useState(true);
  const [skipped, setSkipped] = useState(false);
  const [word, setWord] = useState(0);
  const [done, setDone] = useState(false);
  const countRef = useRef<HTMLSpanElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const tipRef = useRef<SVGCircleElement>(null);
  const paintRef = useRef<HTMLDivElement>(null);

  // Decide whether to play, then run the counter.
  useEffect(() => {
    const skip = document.documentElement.classList.contains("intro-done");
    if (skip) {
      const id = requestAnimationFrame(() => {
        setSkipped(true); // unmount without playing the exit
        setShow(false);
        setReady(true);
      });
      return () => cancelAnimationFrame(id);
    }

    let finish: ReturnType<typeof setTimeout>;
    const controls = animate(0, 100, {
      duration: 2.1,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => {
        if (countRef.current) countRef.current.textContent = String(Math.round(v)).padStart(3, "0");
        if (ringRef.current) ringRef.current.style.strokeDashoffset = String(RING * (1 - v / 100));
        // a glowing spark rides the tip of the ring
        if (tipRef.current) {
          const a = (v / 100) * Math.PI * 2;
          tipRef.current.setAttribute("cx", String(64 + 58 * Math.cos(a)));
          tipRef.current.setAttribute("cy", String(64 + 58 * Math.sin(a)));
        }
        // the logo is painted in colour, clockwise, right behind the spark
        if (paintRef.current) {
          const deg = (v / 100) * 360;
          const mask = `conic-gradient(#000 ${Math.max(0, deg - 14)}deg, rgba(0,0,0,.35) ${deg}deg, transparent ${deg}deg)`;
          paintRef.current.style.maskImage = mask;
          paintRef.current.style.setProperty("-webkit-mask-image", mask);
          paintRef.current.style.filter = `blur(${(1 - v / 100) * 2}px) saturate(${0.6 + (v / 100) * 0.4})`;
        }
        setWord(v < 34 ? 0 : v < 67 ? 1 : 2);
      },
      onComplete: () => {
        if (paintRef.current) {
          paintRef.current.style.maskImage = "none";
          paintRef.current.style.setProperty("-webkit-mask-image", "none");
          paintRef.current.style.filter = "none";
        }
        setDone(true); // ripple + logo pulse
        finish = setTimeout(() => {
          try {
            sessionStorage.setItem(INTRO_KEY, "1");
          } catch {}
          setShow(false); // starts the exit animation
          setReady(true); // hero begins its entrance under the lifting sheet
        }, 650);
      },
    });
    return () => {
      controls.stop();
      clearTimeout(finish);
    };
  }, [setReady]);

  // Keep the page still while the intro is on screen.
  useEffect(() => {
    if (!show) return;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    return () => {
      lenis?.start();
      document.documentElement.style.overflow = "";
    };
  }, [show, lenis]);

  if (skipped) return null;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          className="preloader fixed inset-0 z-[100]"
          role="status"
          aria-label="Loading Seerat Parashakti Foundation"
          exit={{ opacity: 1, transition: { duration: 1.1 } }}
        >
          {/* trailing magenta sheet */}
          <motion.div
            aria-hidden
            className="absolute inset-0 bg-primary"
            exit={{ y: "-100%", transition: { duration: 0.9, ease: EASE, delay: 0.14 } }}
          />

          {/* paper sheet with the content */}
          <motion.div
            aria-hidden
            className="absolute inset-0 flex flex-col overflow-hidden bg-paper px-6"
            exit={{ y: "-100%", transition: { duration: 0.9, ease: EASE } }}
          >
            <div className="absolute inset-0 bg-[radial-gradient(50%_45%_at_50%_45%,var(--blush)_0%,transparent_70%)]" />

            {/* everything sits in one centred column so the eye stays in the middle */}
            <div className="relative flex flex-1 flex-col items-center justify-center">
              <motion.div
                className="relative h-36 w-36"
                initial={{ scale: 0.6, opacity: 0 }}
                animate={done ? { scale: [1, 1.08, 1], opacity: 1 } : { scale: 1, opacity: 1 }}
                transition={{ duration: done ? 0.6 : 0.9, ease: EASE }}
              >
                {/* breathing glow behind the logo */}
                <motion.div
                  aria-hidden
                  className="absolute -inset-8 rounded-full bg-[radial-gradient(circle,var(--primary)_0%,transparent_65%)] blur-2xl"
                  animate={{ scale: [0.85, 1.1, 0.85], opacity: [0.18, 0.34, 0.18] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                />

                {/* slow dashed orbit */}
                <motion.svg
                  aria-hidden
                  viewBox="0 0 128 128"
                  className="absolute -inset-5 h-[calc(100%+2.5rem)] w-[calc(100%+2.5rem)]"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
                >
                  <circle cx="64" cy="64" r="62" fill="none" stroke="var(--primary)" strokeOpacity="0.25" strokeWidth="0.6" strokeDasharray="1 5" strokeLinecap="round" />
                </motion.svg>

                {/* ripples when the ring closes */}
                {done &&
                  [0, 0.18].map((d) => (
                    <motion.span
                      key={d}
                      aria-hidden
                      className="absolute inset-0 rounded-full border-2 border-primary"
                      initial={{ scale: 1, opacity: 0.6 }}
                      animate={{ scale: 1.9, opacity: 0 }}
                      transition={{ duration: 0.9, ease: EASE, delay: d }}
                    />
                  ))}

                <svg viewBox="0 0 128 128" className="absolute inset-0 h-full w-full -rotate-90">
                  <defs>
                    <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="var(--primary)" />
                      <stop offset="60%" stopColor="var(--accent)" />
                      <stop offset="100%" stopColor="var(--gold)" />
                    </linearGradient>
                  </defs>
                  <circle cx="64" cy="64" r="58" fill="none" stroke="var(--line)" strokeWidth="2" />
                  <circle
                    ref={ringRef}
                    cx="64"
                    cy="64"
                    r="58"
                    fill="none"
                    stroke="url(#ring)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray={RING}
                    strokeDashoffset={RING}
                  />
                  <circle
                    ref={tipRef}
                    cx="122"
                    cy="64"
                    r="3.2"
                    fill="var(--gold)"
                    style={{ filter: "drop-shadow(0 0 4px var(--gold)) drop-shadow(0 0 8px var(--accent))", opacity: done ? 0 : 1, transition: "opacity .3s" }}
                  />
                </svg>
                {/* grey "ghost" of the logo, then the colour painted over it */}
                <div className="absolute inset-[14px] overflow-hidden rounded-full opacity-20 grayscale">
                  <Image src="/logo.jpg" alt="" fill sizes="110px" className="object-cover" priority />
                </div>
                <div
                  ref={paintRef}
                  className={`absolute inset-[14px] overflow-hidden rounded-full transition-shadow duration-500 ${done ? "shadow-[0_18px_40px_-16px_var(--primary)]" : ""}`}
                  style={{ maskImage: "conic-gradient(transparent 0deg, transparent 360deg)", WebkitMaskImage: "conic-gradient(transparent 0deg, transparent 360deg)" }}
                >
                  <Image src="/logo.jpg" alt="" fill sizes="110px" className="object-cover" priority />
                </div>
              </motion.div>

              <p className="mt-9 flex items-center gap-3 font-display text-[2.6rem] min-[380px]:text-5xl leading-[1.3] font-light tracking-[-0.03em] text-ink sm:text-7xl">
                <span>For</span>
                <span className="relative inline-flex h-[1.3em] w-[4.6em] overflow-hidden">
                  <AnimatePresence initial={false}>
                    <motion.span
                      key={words[word].text}
                      className={`absolute top-0 left-0 italic ${words[word].className}`}
                      initial={{ y: "105%", filter: "blur(8px)" }}
                      animate={{ y: "0%", filter: "blur(0px)" }}
                      exit={{ y: "-105%", filter: "blur(8px)" }}
                      transition={{ duration: 0.6, ease: EASE }}
                    >
                      {words[word].text}
                      {word < 2 ? "," : "."}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </p>

              {/* who we are + progress, quiet and centred */}
              <motion.div
                className="mt-6 flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
              >
                <p className="max-w-[19rem] text-sm text-ink-soft sm:max-w-none">
                  <span className="font-semibold text-ink">Seerat Parashakti Foundation</span>
                  <span className="hidden sm:inline"> · </span>
                  <br className="sm:hidden" />
                  Free legal aid &amp; awareness for women and children
                </p>
                <p className="mt-5 text-xs font-semibold tracking-[0.3em] text-muted tabular-nums">
                  <span ref={countRef}>000</span>
                  <span className="text-primary">%</span>
                </p>
              </motion.div>
            </div>

          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
