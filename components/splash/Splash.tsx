"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { isSplashDone, markSplashDone } from "@/lib/splash";
import PoolStory from "./PoolStory";

const STAGES = ["Designing", "Excavating", "Tiling", "Filling"] as const;
const STAGE_MS = 560;
/** Long enough for the whole story to play, so it never cuts off mid-fill. */
const MIN_MS = STAGE_MS * STAGES.length + 650;
/** Never hold anyone longer than this, however slow the network. */
const MAX_MS = 4200;
const LIFT_EASE = [0.76, 0, 0.24, 1] as const;

type Phase = "story" | "lifting" | "gone";

/**
 * First-visit intro: the full logo, then a pool built from blueprint to
 * water while the page loads underneath. Then the whole screen lifts away
 * on a wave. Plays once per session; repeat visits never see it (the
 * inline script in app/layout.tsx hides it before first paint).
 */
export default function Splash() {
  const [phase, setPhase] = useState<Phase>("story");
  const [stage, setStage] = useState(-1);

  useEffect(() => {
    if (isSplashDone()) {
      setPhase("gone");
      return;
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: number[] = [];
    let cancelled = false;

    if (reduce) {
      setStage(STAGES.length); // show the finished picture, no build-up
    } else {
      for (let i = 0; i <= STAGES.length; i++) {
        timers.push(window.setTimeout(() => setStage(i), i * STAGE_MS));
      }
    }

    let lifted = false;
    const lift = () => {
      if (lifted || cancelled) return;
      lifted = true;
      markSplashDone();
      setPhase("lifting");
    };

    const pageLoaded =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise<void>((r) => window.addEventListener("load", () => r(), { once: true }));
    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    const minShown = new Promise<void>((r) => timers.push(window.setTimeout(r, reduce ? 700 : MIN_MS)));

    Promise.all([pageLoaded, fontsReady, minShown]).then(lift);
    timers.push(window.setTimeout(lift, MAX_MS));

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, []);

  if (phase === "gone") return null;

  const caption = STAGES[Math.min(Math.max(stage, 0), STAGES.length - 1)];

  return (
    <div
      className="splash fixed inset-0 z-[100]"
      data-open={phase === "story" ? "" : undefined}
      style={{ pointerEvents: phase === "lifting" ? "none" : "auto" }}
    >
      <motion.div
        className="grain absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-slate-950 via-[#0b1640] to-[#14225c] px-6"
        initial={false}
        animate={phase === "lifting" ? { y: "-118%" } : { y: 0 }}
        transition={{ duration: 0.95, ease: LIFT_EASE }}
        onAnimationComplete={() => phase === "lifting" && setPhase("gone")}
      >
        <span role="status" className="sr-only">
          Loading Denny Tech Blue Horizon Pools
        </span>

        {/* Ambient light in the logo's two end colours */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-1/2 top-[38%] h-[46vmin] w-[46vmin] -translate-x-[70%] -translate-y-1/2 rounded-full bg-sky-500/20 blur-[90px]" />
          <div className="absolute left-1/2 top-[52%] h-[40vmin] w-[40vmin] -translate-x-[20%] -translate-y-1/2 rounded-full bg-fuchsia-600/15 blur-[90px]" />
        </div>

        {/* The full name exactly as the logo sets it. CSS-animated so it is
            already rising at first paint, before hydration. */}
        <div className="relative w-[min(88vw,560px)] animate-[splash-rise_0.9s_cubic-bezier(0.22,1,0.36,1)_both]">
          <Image
            src="/images/pool/logo-light.png"
            alt="Denny Tech Blue Horizon Pools"
            width={1200}
            height={400}
            priority
            unoptimized
            className="h-auto w-full"
          />
        </div>

        <div className="relative mt-6 w-[min(80vw,440px)] animate-[splash-rise_0.9s_0.15s_cubic-bezier(0.22,1,0.36,1)_both] sm:mt-8">
          <PoolStory stage={stage} />
        </div>

        {/* Where we are in the build: a real sequence, so it is shown as one */}
        <div className="relative mt-5 flex h-12 flex-col items-center gap-3 animate-[splash-rise_0.9s_0.25s_cubic-bezier(0.22,1,0.36,1)_both]">
          <div className="flex gap-1.5" aria-hidden>
            {STAGES.map((s, i) => (
              <span key={s} className="relative h-[3px] w-9 overflow-hidden rounded-full bg-white/10">
                <motion.span
                  className="absolute inset-0 origin-left rounded-full"
                  style={{ background: "var(--water-gradient)" }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: stage >= i ? 1 : 0 }}
                  transition={{ duration: STAGE_MS / 1000, ease: "easeOut" }}
                />
              </span>
            ))}
          </div>
          <div className="relative h-5 w-40 text-center">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={caption}
                className="absolute inset-x-0 text-sm font-medium tracking-wide text-slate-300"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
              >
                {caption}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        {/* Wavy lower edge: as the screen lifts, it leaves on a swell */}
        <div aria-hidden className="absolute left-0 top-full h-[9vh] min-h-12 w-full overflow-hidden">
          <svg
            viewBox="0 0 2880 80"
            preserveAspectRatio="none"
            className="swell swell--front absolute inset-y-0 left-0 h-full w-[200%]"
          >
            <path
              fill="#14225c"
              d="M0 0 H2880 V30 C2760 70 2640 70 2520 30 S2280 -10 2160 30 S1920 70 1800 30 S1560 -10 1440 30 C1320 70 1200 70 1080 30 S840 -10 720 30 S480 70 360 30 S120 -10 0 30 Z"
            />
          </svg>
        </div>
      </motion.div>
    </div>
  );
}
