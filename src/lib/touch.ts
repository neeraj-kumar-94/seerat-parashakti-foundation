"use client";

import { useEffect, useState } from "react";

/** True on phones/tablets where there is no hover (touch-first input). */
export function useIsTouch() {
  const [touch, setTouch] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(hover: none) and (pointer: coarse)");
    const update = () => setTouch(mq.matches);
    const id = requestAnimationFrame(update);
    mq.addEventListener("change", update);
    return () => {
      cancelAnimationFrame(id);
      mq.removeEventListener("change", update);
    };
  }, []);
  return touch;
}

/** A tiny vibration tick on Android; silently ignored elsewhere. */
export function haptic(ms = 8) {
  try {
    navigator.vibrate?.(ms);
  } catch {}
}
