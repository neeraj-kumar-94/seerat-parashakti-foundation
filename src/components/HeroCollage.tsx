"use client";

import Image from "next/image";
import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { EASE } from "@/components/ui/motion";
import { haptic, useIsTouch } from "@/lib/touch";
import { photos } from "@/data/site";

type Card = {
  photo: { src: string; alt: string };
  story: string;
  note: string;
  /** 0 = left, 1 = centre, 2 = right: used to push neighbours apart */
  pos: number;
  rotate: number;
  from: { rotate: number; scale: number };
  delay: number;
  z: number;
  className: string;
  radius: string;
  aspect: string;
  sizes: string;
  priority?: boolean;
};

const cards: Card[] = [
  {
    photo: photos.fieldVisit,
    story: "Field visit",
    note: "Meeting children where they live",
    pos: 0,
    rotate: -7,
    from: { rotate: -14, scale: 0.9 },
    delay: 0.3,
    z: 0,
    className: "top-4 left-0 w-[46%]",
    radius: "rounded-[1.75rem]",
    aspect: "aspect-[3/4]",
    sizes: "(max-width: 1024px) 45vw, 240px",
  },
  {
    photo: photos.girlsSmiles,
    story: "Smiles we protect",
    note: "Every child deserves to feel safe",
    pos: 1,
    rotate: 0,
    from: { rotate: 0, scale: 0.85 },
    delay: 0.2,
    z: 5,
    className: "top-[18%] left-[24%] w-[54%]",
    radius: "rounded-[2rem]",
    aspect: "aspect-[4/5]",
    sizes: "(max-width: 1024px) 55vw, 290px",
    priority: true,
  },
  {
    photo: photos.booksGroup,
    story: "Books for every child",
    note: "'All in One' reading kits",
    pos: 2,
    rotate: 6,
    from: { rotate: 14, scale: 0.9 },
    delay: 0.45,
    z: 10,
    className: "right-0 bottom-6 w-[46%]",
    radius: "rounded-[1.75rem]",
    aspect: "aspect-[3/4]",
    sizes: "(max-width: 1024px) 45vw, 240px",
  },
];

/**
 * "Pull a memory from the pile".
 * Hover a photo and it is lifted out of the stack: it straightens, comes to
 * the front and tilts toward the cursor with a moving glare, while the photo
 * inside drifts the other way for depth. The other photos step aside and
 * fade to a faded-print look. The foundation's seal is stamped onto the
 * corner and a handwritten-style label slides out underneath.
 *
 * On phones (no hover) the pile becomes a deck: the front photo carries the
 * seal and label, swipe it left/right to send it to the back, or tap a photo
 * behind to bring it forward.
 */
export default function HeroCollage({
  ready,
  parallax,
  children,
}: {
  ready: boolean;
  parallax: MotionValue<number>[];
  children?: React.ReactNode;
}) {
  const touch = useIsTouch();
  const [hovered, setHovered] = useState<number | null>(null);
  // touch deck: card indices from back to front
  const [order, setOrder] = useState([0, 1, 2]);
  const [flying, setFlying] = useState<{ i: number; dir: number } | null>(null);
  const front = order[order.length - 1];
  const active = touch ? front : hovered;

  const toBack = (i: number) => setOrder((o) => [i, ...o.filter((x) => x !== i)]);
  const toFront = (i: number) => setOrder((o) => [...o.filter((x) => x !== i), i]);

  return (
    <div
      className="relative mx-auto h-[460px] w-full max-w-[520px] sm:h-[560px] lg:h-[min(560px,70svh)] lg:max-w-[min(520px,65svh)]"
      onMouseLeave={() => !touch && setHovered(null)}
    >
      {cards.map((card, i) => (
        <CollageCard
          key={card.story}
          card={card}
          ready={ready}
          y={parallax[card.pos]}
          state={active === null ? "rest" : active === i ? "lifted" : "aside"}
          // phones: no side-stepping (the screen is too narrow for it)
          push={touch || active === null ? 0 : Math.sign(card.pos - cards[active].pos)}
          // front card sits above the floating badge so its seal shows
          z={touch ? (i === front ? 30 : 5 + order.indexOf(i) * 5) : undefined}
          onEnter={() => !touch && setHovered(i)}
          swipeable={touch && i === front && !flying}
          flyDir={flying?.i === i ? flying.dir : 0}
          onSwipe={(dir) => {
            haptic(12);
            setFlying({ i, dir });
          }}
          onFlown={() => {
            toBack(i);
            setFlying(null);
          }}
          onTapBehind={touch && i !== front ? () => (haptic(), toFront(i)) : undefined}
        />
      ))}
      {children}

      {/* swipe hint + which photo is in front (phones only) */}
      {touch && (
        <div className="absolute inset-x-0 -bottom-9 flex items-center justify-center gap-3 text-[11px] font-semibold tracking-[0.2em] text-muted uppercase">
          <motion.span animate={{ x: [-3, 3, -3] }} transition={{ duration: 1.6, repeat: Infinity }}>
            ←
          </motion.span>
          Swipe photos
          <span className="flex gap-1.5">
            {cards.map((c, i) => (
              <span
                key={c.story}
                className={`h-1.5 rounded-full transition-all duration-500 ${i === front ? "w-5 bg-primary" : "w-1.5 bg-line"}`}
              />
            ))}
          </span>
          <motion.span animate={{ x: [3, -3, 3] }} transition={{ duration: 1.6, repeat: Infinity }}>
            →
          </motion.span>
        </div>
      )}
    </div>
  );
}

function CollageCard({
  card,
  ready,
  y,
  state,
  push,
  z,
  onEnter,
  swipeable,
  flyDir,
  onSwipe,
  onFlown,
  onTapBehind,
}: {
  card: Card;
  ready: boolean;
  y: MotionValue<number>;
  state: "rest" | "lifted" | "aside";
  push: number;
  z?: number;
  onEnter: () => void;
  swipeable: boolean;
  flyDir: number;
  onSwipe: (dir: number) => void;
  onFlown: () => void;
  onTapBehind?: () => void;
}) {
  const [entered, setEntered] = useState(false);

  // cursor position over the card, -0.5 … 0.5
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 180, damping: 18, mass: 0.6 };
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-12, 12]), spring);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [10, -10]), spring);
  const imgX = useSpring(useTransform(px, [-0.5, 0.5], [14, -14]), spring);
  const imgY = useSpring(useTransform(py, [-0.5, 0.5], [14, -14]), spring);
  const glareX = useTransform(px, [-0.5, 0.5], [0, 100]);
  const glareY = useTransform(py, [-0.5, 0.5], [0, 100]);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,.45), transparent 55%)`;

  const lifted = state === "lifted";
  const aside = state === "aside";

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <motion.div
      style={{ y, zIndex: flyDir ? 40 : z ?? (lifted ? 30 : card.z) }}
      initial={{ opacity: 0, ...card.from }}
      animate={
        !ready
          ? undefined
          : flyDir
            ? { x: flyDir * 520, rotate: flyDir * 28, opacity: 0 }
            : {
                opacity: 1,
                rotate: lifted ? 0 : card.rotate + push * 3,
                scale: lifted ? 1.07 : aside ? 0.94 : 1,
                x: push * 34,
              }
      }
      transition={
        flyDir
          ? { duration: 0.38, ease: [0.4, 0, 1, 1] }
          : entered
            ? { type: "spring", stiffness: 220, damping: 24 }
            : { duration: 1.25, ease: EASE, delay: card.delay }
      }
      onAnimationComplete={() => {
        if (flyDir) onFlown();
        else if (ready) setEntered(true);
      }}
      drag={swipeable ? "x" : false}
      dragSnapToOrigin
      dragElastic={0.7}
      onDragEnd={(_, info) => {
        if (Math.abs(info.offset.x) > 70 || Math.abs(info.velocity.x) > 450) {
          onSwipe(Math.sign(info.offset.x || info.velocity.x));
        }
      }}
      onTap={onTapBehind}
      onMouseEnter={onEnter}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className={`absolute ${card.className}`}
    >
      <motion.div
        style={{ rotateX, rotateY, transformPerspective: 900 }}
        className="relative"
      >
        {/* the print */}
        <motion.div
          animate={{
            filter: aside
              ? "grayscale(0.7) sepia(0.25) brightness(1.04)"
              : "grayscale(0) sepia(0) brightness(1)",
          }}
          transition={{ duration: 0.5 }}
          className={`relative overflow-hidden bg-paper-deep ring-8 ring-white transition-shadow duration-500 ${card.radius} ${lifted ? "shadow-[0_40px_80px_-30px_rgba(232,23,127,0.55)]" : "shadow-2xl shadow-ink/20"}`}
        >
          <div className={`relative overflow-hidden ${card.aspect}`}>
            <motion.div
              className="absolute -inset-4"
              style={{ x: imgX, y: imgY }}
              initial={card.priority ? { scale: 1.15 } : false}
              animate={ready ? { scale: lifted ? 1.1 : 1 } : undefined}
              transition={
                card.priority && !entered
                  ? { duration: 8, ease: "easeOut" }
                  : { duration: 0.8, ease: EASE }
              }
            >
              <Image
                src={card.photo.src}
                alt={card.photo.alt}
                fill
                priority={card.priority}
                sizes={card.sizes}
                className="object-cover"
              />
            </motion.div>

            {/* light catching the print */}
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0 mix-blend-soft-light"
              style={{ background: glare }}
              animate={{ opacity: lifted ? 1 : 0 }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </motion.div>

        {/* seal stamped onto the corner */}
        <AnimatePresence>
          {lifted && (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -top-5 -right-5 h-16 w-16"
              initial={{ scale: 2.4, opacity: 0, rotate: -40 }}
              animate={{ scale: 1, opacity: 1, rotate: -12 }}
              exit={{ scale: 0.6, opacity: 0, transition: { duration: 0.2 } }}
              transition={{ type: "spring", stiffness: 420, damping: 18, delay: 0.12 }}
            >
              <motion.span
                className="absolute inset-0 rounded-full border-2 border-primary"
                initial={{ scale: 1, opacity: 0.7 }}
                animate={{ scale: 1.8, opacity: 0 }}
                transition={{ duration: 0.7, ease: EASE, delay: 0.22 }}
              />
              <span className="absolute inset-0 overflow-hidden rounded-full shadow-lg ring-4 ring-white">
                <Image src="/logo.jpg" alt="" fill sizes="64px" className="object-cover" />
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* label sliding out from under the print */}
        <AnimatePresence>
          {lifted && (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -bottom-6 left-1/2 w-max max-w-[16rem] rounded-xl bg-white px-4 py-2.5 text-center shadow-xl shadow-ink/10"
              initial={{ y: -24, x: "-50%", opacity: 0, rotate: 0 }}
              animate={{ y: 0, x: "-50%", opacity: 1, rotate: -2 }}
              exit={{ y: -16, x: "-50%", opacity: 0, transition: { duration: 0.2 } }}
              transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.05 }}
            >
              <p className="font-display text-lg leading-tight italic text-ink">
                {card.story}
              </p>
              <p className="mt-0.5 text-[11px] font-medium text-muted">{card.note}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
