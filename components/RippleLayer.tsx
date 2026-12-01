"use client";

import { useEffect } from "react";

/**
 * Water ripple on press for anything marked `data-ripple`.
 *
 * One delegated listener instead of a wrapper per button, so marking a
 * control is a single attribute and works on links and buttons alike. The
 * ripple takes the control's text colour, so it reads on light and dark
 * buttons without per-button configuration.
 */
export default function RippleLayer() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onDown = (e: PointerEvent) => {
      const host = (e.target as Element | null)?.closest<HTMLElement>("[data-ripple]");
      if (!host) return;

      const rect = host.getBoundingClientRect();
      // Big enough to reach the farthest corner from the press point.
      const size =
        2 *
        Math.hypot(
          Math.max(e.clientX - rect.left, rect.right - e.clientX),
          Math.max(e.clientY - rect.top, rect.bottom - e.clientY)
        );

      const ripple = document.createElement("span");
      ripple.className = "ripple";
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left}px`;
      ripple.style.top = `${e.clientY - rect.top}px`;
      host.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
    };

    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);

  return null;
}
