"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "motion/react";
import { navLinks, sectionHref } from "@/data/site";
import { usePathname } from "next/navigation";
import { EASE } from "@/components/ui/motion";

/** Scroll-spy: the last section whose top has passed 40% of the viewport. */
function getActiveSection() {
  const line = window.innerHeight * 0.4;
  let current: string | null = null;
  for (const { href } of navLinks) {
    if (!href.startsWith("#")) continue;
    const el = document.querySelector(href);
    if (el && el.getBoundingClientRect().top <= line) current = href;
  }
  return current;
}

const glass =
  "bg-white/75 ring-1 ring-line backdrop-blur-xl shadow-[0_8px_30px_-14px_rgba(29,20,32,0.3)]";

/**
 * "Dynamic island" header.
 * - Left: logo in a glass pill.
 * - Centre: a black capsule showing the section you are in (scroll-spy).
 *   On desktop it expands into the full menu on hover, focus or click.
 *   On phones and tablets tapping it opens the full-screen menu.
 * - Right: Support Us.
 */
export default function Header() {
  const [open, setOpen] = useState(false); // full-screen menu (below lg)
  const [expanded, setExpanded] = useState(false); // island menu (lg+)
  const [isLg, setIsLg] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const islandRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const lenis = useLenis();

  const pathname = usePathname();
  const onHome = pathname === "/";
  const to = (href: string) => sectionHref(href, onHome);
  // on the home page the section in view is active; elsewhere the page itself
  const current = onHome ? active : pathname;
  const activeIndex = navLinks.findIndex((l) => l.href === current);
  const activeLabel = activeIndex >= 0 ? navLinks[activeIndex].label : "Home";
  const pad = (n: number) => String(n).padStart(2, "0");
  const count = activeIndex >= 0 ? `${pad(activeIndex + 1)}/${pad(navLinks.length)}` : "";
  const menuOpen = isLg ? expanded : open;
  const pill = hovered ?? current;

  // Freeze page scroll while the full-screen menu is open.
  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open, lenis]);

  // Track active section and breakpoint on load and resize.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => {
      setActive(getActiveSection());
      setIsLg(mq.matches);
      if (mq.matches) setOpen(false);
      else setExpanded(false);
    };
    const id = requestAnimationFrame(update);
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("resize", update);
    };
  }, []);

  // Escape closes whichever menu is open.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      // Don't leave focus on a link that is about to be hidden.
      if (islandRef.current?.contains(document.activeElement)) buttonRef.current?.focus();
      setExpanded(false);
      setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useMotionValueEvent(scrollY, "change", () => {
    setActive(getActiveSection());
  });

  const collapse = () => {
    setExpanded(false);
    setHovered(null);
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <div className="relative mx-auto flex max-w-7xl items-start justify-between gap-3">
          {/* Logo */}
          <a
            href={onHome ? "#top" : "/"}
            aria-label="Seerat Parashakti Foundation — home"
            className={`flex h-12 shrink-0 items-center gap-2.5 rounded-full p-1 sm:pr-4 ${glass}`}
          >
            <Image
              src="/logo.jpg"
              alt=""
              width={40}
              height={40}
              className="rounded-full"
              priority
            />
            <span className="hidden font-display text-[1.05rem] leading-none font-semibold tracking-tight text-ink sm:block">
              Seerat Parashakti
              <span className="mt-0.5 block font-sans text-[0.6rem] font-semibold tracking-[0.22em] text-muted uppercase">
                Foundation
              </span>
            </span>
          </a>

          {/* Island */}
          <div
            ref={islandRef}
            className="min-w-0 lg:absolute lg:top-0 lg:left-1/2 lg:-translate-x-1/2"
            onPointerEnter={(e) => isLg && e.pointerType === "mouse" && setExpanded(true)}
            onPointerLeave={(e) => e.pointerType === "mouse" && collapse()}
            onBlur={(e) => {
              if (!islandRef.current?.contains(e.relatedTarget as Node)) collapse();
            }}
          >
            <div
              className={`overflow-hidden bg-night text-white shadow-[0_18px_40px_-16px_rgba(23,15,25,0.6)] transition-[width,height,border-radius] duration-700 ease-out-expo ${
                expanded
                  ? "h-[7.5rem] w-[40rem] rounded-[1.9rem]"
                  : "h-12 rounded-[1.75rem] lg:w-[18.5rem]"
              }`}
            >
              {/* Collapsed row: where you are */}
              <button
                ref={buttonRef}
                type="button"
                onClick={() => (isLg ? setExpanded((x) => !x) : setOpen((o) => !o))}
                aria-expanded={menuOpen}
                aria-controls={isLg ? "island-menu" : "mobile-menu"}
                aria-label={`${menuOpen ? "Close" : "Open"} menu — current section: ${activeLabel}`}
                className="flex h-12 w-full items-center gap-3 pr-1.5 pl-5 text-left"
              >
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden>
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>

                <span className="relative h-6 w-[6.5rem] overflow-hidden lg:flex-1" aria-hidden>
                  <AnimatePresence initial={false}>
                    <motion.span
                      key={activeLabel}
                      className="absolute inset-0 truncate font-display text-[1.05rem] leading-6 italic"
                      initial={{ y: "100%", opacity: 0 }}
                      animate={{ y: "0%", opacity: 1 }}
                      exit={{ y: "-100%", opacity: 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                    >
                      {activeLabel}
                    </motion.span>
                  </AnimatePresence>
                </span>

                {count && (
                  <span className="hidden text-xs text-white/50 tabular-nums sm:inline" aria-hidden>
                    {count}
                  </span>
                )}
                <span className="flex h-9 shrink-0 items-center gap-2 rounded-full bg-white/12 px-3.5 text-xs font-semibold" aria-hidden>
                  <span className="flex h-2.5 w-3.5 flex-col justify-between">
                    <span
                      className={`h-px w-full bg-current transition-transform duration-300 ${menuOpen ? "translate-y-[4.5px] rotate-45" : ""}`}
                    />
                    <span
                      className={`h-px w-full bg-current transition-transform duration-300 ${menuOpen ? "-translate-y-[4.5px] -rotate-45" : ""}`}
                    />
                  </span>
                  {menuOpen ? "Close" : "Menu"}
                </span>
              </button>

              {/* Expanded row: all links (desktop) */}
              <nav
                id="island-menu"
                aria-label="Main"
                onPointerLeave={() => setHovered(null)}
                className={`hidden gap-1 px-3 pt-1.5 pb-3 transition-[opacity,transform] duration-500 ease-out-expo lg:flex ${
                  expanded
                    ? "translate-y-0 opacity-100 delay-150"
                    : "pointer-events-none invisible -translate-y-2 opacity-0"
                }`}
              >
                {navLinks.map((link) => {
                  const isActive = current === link.href;
                  return (
                    <a
                      key={link.href}
                      href={to(link.href)}
                      aria-current={isActive ? "location" : undefined}
                      onClick={collapse}
                      onPointerEnter={() => setHovered(link.href)}
                      onFocus={() => setHovered(link.href)}
                      className={`relative flex-1 rounded-2xl py-3.5 text-center text-sm font-medium transition-colors duration-300 ${
                        isActive ? "text-white" : "text-white/70 hover:text-white"
                      }`}
                    >
                      {isActive && <span className="absolute inset-0 rounded-2xl bg-primary" />}
                      {pill === link.href && !isActive && (
                        <motion.span
                          layoutId="island-hover"
                          className="absolute inset-0 rounded-2xl bg-white/10"
                          transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        />
                      )}
                      <span className="relative">{link.label}</span>
                    </a>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Support */}
          <a
            href={to("#get-involved")}
            className={`group hidden h-12 shrink-0 items-center gap-2 rounded-full px-5 text-sm font-semibold text-ink transition-colors duration-300 hover:bg-primary hover:text-white sm:inline-flex ${glass}`}
          >
            <span className="text-primary transition-colors duration-300 group-hover:text-white" aria-hidden>
              ♥
            </span>
            Support Us
          </a>
        </div>

        {/* Scroll progress */}
        <motion.div
          aria-hidden
          className="fixed inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r from-primary via-accent to-gold"
          style={{ scaleX: progress }}
        />
      </header>

      {/* Full-screen menu (phones / tablets) */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-end bg-night px-6 pt-28 pb-10 text-white lg:hidden"
            initial={{ clipPath: "circle(0% at 50% 0%)" }}
            animate={{ clipPath: "circle(150% at 50% 0%)" }}
            exit={{ clipPath: "circle(0% at 50% 0%)" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={to(link.href)}
                  onClick={() => setOpen(false)}
                  aria-current={current === link.href ? "location" : undefined}
                  className={`font-display text-5xl font-light tracking-tight ${
                    current === link.href ? "text-primary-light italic" : ""
                  }`}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease: EASE }}
                >
                  <span className="mr-3 align-top font-sans text-xs text-primary-light">
                    0{i + 1}
                  </span>
                  {link.label}
                </motion.a>
              ))}
            </nav>
            <a
              href={to("#get-involved")}
              onClick={() => setOpen(false)}
              className="mt-10 rounded-full bg-primary py-4 text-center font-semibold"
            >
              Support Us
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
