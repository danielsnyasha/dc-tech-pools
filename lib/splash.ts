"use client";

import { useEffect, useState } from "react";

/** sessionStorage key: the splash plays once per browser tab session. */
export const SPLASH_KEY = "dtbh-splash";
const DONE_EVENT = "splash:done";

/**
 * "skip" is set by the inline script in the root layout before first paint,
 * when the splash already played this session (CSS then hides it outright).
 * "done" is set by the splash itself as it begins to lift.
 */
export function isSplashDone(): boolean {
  if (typeof document === "undefined") return false;
  const state = document.documentElement.dataset.splash;
  return state === "skip" || state === "done";
}

/** Called by the splash as it starts to lift, so the hero animates in underneath it. */
export function markSplashDone() {
  document.documentElement.dataset.splash = "done";
  try {
    sessionStorage.setItem(SPLASH_KEY, "1");
  } catch {
    // Private mode: it will just play again next visit.
  }
  window.dispatchEvent(new Event(DONE_EVENT));
}

/**
 * True once the page is on show. The hero holds its entrance until then;
 * otherwise it would play out unseen beneath the splash.
 */
export function useSplashDone(): boolean {
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (isSplashDone()) {
      setDone(true);
      return;
    }
    const onDone = () => setDone(true);
    window.addEventListener(DONE_EVENT, onDone);
    return () => window.removeEventListener(DONE_EVENT, onDone);
  }, []);

  return done;
}
