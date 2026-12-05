"use client";

import { createContext, useContext, useState } from "react";

/**
 * Shares whether the intro (preloader) has finished, so the hero can
 * hold its entrance animations until the page is actually revealed.
 */
const IntroContext = createContext<{
  ready: boolean;
  setReady: (ready: boolean) => void;
}>({ ready: true, setReady: () => {} });

export function IntroProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  return (
    <IntroContext.Provider value={{ ready, setReady }}>
      {children}
    </IntroContext.Provider>
  );
}

export const useIntro = () => useContext(IntroContext);
