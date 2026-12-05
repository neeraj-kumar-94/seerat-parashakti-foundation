"use client";

import { ReactLenis } from "lenis/react";
import { MotionConfig, useReducedMotion } from "motion/react";

/**
 * Smooth (inertial) scrolling with Lenis, plus a Motion config that
 * honours the visitor's "reduce motion" setting everywhere.
 */
export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode;
}) {
  const reduce = useReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      {reduce ? (
        children
      ) : (
        <ReactLenis
          root
          options={{ lerp: 0.1, anchors: { offset: -80 }, autoRaf: true }}
        >
          {children}
        </ReactLenis>
      )}
    </MotionConfig>
  );
}
