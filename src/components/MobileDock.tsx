"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { EASE } from "@/components/ui/motion";
import { Instagram } from "@/components/ui/icons";
import { contact, sectionHref } from "@/data/site";
import { usePathname } from "next/navigation";
import { haptic } from "@/lib/touch";

/**
 * Phones only: a small dock in thumb reach. It rises once the hero is
 * behind you and tucks away again when the footer arrives (the footer has
 * the same links). A ring around the arrow shows how far down you are.
 */
export default function MobileDock() {
  const lenis = useLenis();
  const onHome = usePathname() === "/";
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const y = scrollY;
      const footer = document.querySelector("footer");
      const footerTop = footer ? footer.getBoundingClientRect().top : Infinity;
      setShow(y > innerHeight * 0.8 && footerTop > innerHeight - 40);
      setProgress(max > 0 ? y / max : 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  const R = 15;
  const C = 2 * Math.PI * R;

  return (
    <AnimatePresence>
      {show && (
        <motion.nav
          aria-label="Quick actions"
          initial={{ y: 90, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 90, opacity: 0, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 320, damping: 28 }}
          className="pointer-events-none fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 flex justify-center lg:hidden"
        >
          <div className="pointer-events-auto flex items-center gap-1.5 rounded-full bg-night/90 p-1.5 shadow-[0_20px_40px_-12px_rgba(23,15,25,0.55)] ring-1 ring-white/10 backdrop-blur-xl">
            <a
              href={contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              onClick={() => haptic()}
              className="flex h-12 w-12 items-center justify-center rounded-full text-white/80 transition active:scale-90 active:bg-white/10"
            >
              <Instagram className="h-5 w-5" />
            </a>

            <motion.a
              href={sectionHref("#get-involved", onHome)}
              onClick={() => haptic(10)}
              whileTap={{ scale: 0.94 }}
              className="relative flex h-12 items-center gap-2 overflow-hidden rounded-full bg-primary px-6 text-sm font-semibold text-white"
            >
              {/* a soft shine passes over the button every few seconds */}
              <motion.span
                aria-hidden
                className="absolute inset-y-0 -left-1/2 w-1/3 skew-x-[-20deg] bg-white/25"
                animate={{ x: ["0%", "450%"] }}
                transition={{ duration: 1.1, ease: EASE, repeat: Infinity, repeatDelay: 3.2 }}
              />
              <span aria-hidden>♥</span> Support Us
            </motion.a>

            <button
              type="button"
              aria-label="Back to top"
              onClick={() => {
                haptic();
                if (lenis) lenis.scrollTo(0);
                else scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="relative flex h-12 w-12 items-center justify-center rounded-full text-white transition active:scale-90"
            >
              <svg viewBox="0 0 36 36" className="absolute inset-0 m-auto h-10 w-10 -rotate-90" aria-hidden>
                <circle cx="18" cy="18" r={R} fill="none" stroke="rgba(255,255,255,.15)" strokeWidth="2" />
                <circle
                  cx="18"
                  cy="18"
                  r={R}
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray={C}
                  strokeDashoffset={C * (1 - progress)}
                />
              </svg>
              <span aria-hidden className="text-base">↑</span>
            </button>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}
