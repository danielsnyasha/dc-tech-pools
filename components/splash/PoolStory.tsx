"use client";

import { motion } from "framer-motion";

/**
 * A cross-section of a pool being made, one stage at a time:
 *   0 designing   - a blueprint outline is drawn over the ground
 *   1 excavating  - the basin is dug out, soil kicks up
 *   2 tiling      - the shell is tiled and coping set on both edges
 *   3 filling     - water rises with a moving surface
 *   4 done        - a ladder, a drop and its ripple, a few glints
 *
 * Stages are driven from outside so the same picture can be shown already
 * finished (reduced motion) or played through (the splash).
 */

const EASE = [0.22, 1, 0.36, 1] as const;
const GROUND = 44;

// Shallow end on the left, sloping to the deep end on the right.
const BASIN_OPEN = "M34 44 V72 Q34 80 42 80.6 L150 88 L246 108 Q262 111.5 266 100 L286 44";
const BASIN = `${BASIN_OPEN} Z`;

// A surface line twice the scene width; it slides one period and loops.
const SURFACE = (() => {
  let d = "M-40 0";
  for (let x = -40; x < 360; x += 40) d += ` q10 -2.2 20 0 t20 0`;
  return d;
})();

const DIRT = [
  { x: 92, dx: -10, h: 16, d: 0 },
  { x: 128, dx: 6, h: 22, d: 0.08 },
  { x: 170, dx: -6, h: 18, d: 0.16 },
  { x: 205, dx: 9, h: 24, d: 0.05 },
  { x: 236, dx: 4, h: 14, d: 0.2 },
  { x: 64, dx: -7, h: 12, d: 0.12 },
];

const GLINTS = [
  { x: 96, y: 60, s: 1, d: 0.25 },
  { x: 214, y: 66, s: 0.8, d: 0.55 },
  { x: 160, y: 57, s: 0.6, d: 0.85 },
];

export default function PoolStory({ stage }: { stage: number }) {
  const at = (n: number) => stage >= n;

  return (
    <svg viewBox="0 0 320 126" className="w-full h-auto overflow-visible" aria-hidden>
      <defs>
        <linearGradient id="ps-water" x1="0" x2="320" y1="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#38bdf8" />
          <stop offset="0.5" stopColor="#2563eb" />
          <stop offset="1" stopColor="#d946ef" />
        </linearGradient>
        <linearGradient id="ps-depth" x1="0" x2="0" y1="44" y2="112" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff" stopOpacity="0.22" />
          <stop offset="1" stopColor="#000" stopOpacity="0.35" />
        </linearGradient>
        <pattern id="ps-soil" width="9" height="9" patternUnits="userSpaceOnUse">
          <rect width="9" height="9" fill="#0f1b47" />
          <circle cx="2" cy="3" r="0.7" fill="#24346e" />
          <circle cx="6.5" cy="7" r="0.5" fill="#1d2b5e" />
        </pattern>
        {/* Soft fade at both ends so the ground has no hard edge. */}
        <linearGradient id="ps-fade" x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.12" stopColor="#fff" />
          <stop offset="0.88" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <mask id="ps-edges">
          <rect x="-20" y="-40" width="360" height="200" fill="url(#ps-fade)" />
        </mask>
        <clipPath id="ps-basin">
          <path d={BASIN} />
        </clipPath>
        <clipPath id="ps-blueprint">
          <motion.rect
            x="0"
            y="0"
            height="126"
            initial={{ width: 0 }}
            animate={{ width: at(0) ? 320 : 0 }}
            transition={{ duration: 0.55, ease: EASE }}
          />
        </clipPath>
        <clipPath id="ps-dig">
          <motion.rect
            x="0"
            y={GROUND}
            width="320"
            initial={{ height: 0 }}
            animate={{ height: at(1) ? 80 : 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          />
        </clipPath>
      </defs>

      <g mask="url(#ps-edges)">
        {/* Ground */}
        <rect x="0" y={GROUND} width="320" height="82" fill="url(#ps-soil)" />
        <line x1="0" x2="320" y1={GROUND} y2={GROUND} stroke="#64748b" strokeOpacity="0.45" />

        {/* 1. Excavated hollow */}
        <g clipPath="url(#ps-dig)">
          <path d={BASIN} fill="#050a20" />
        </g>

        {/* 3. Water, clipped to the basin */}
        <g clipPath="url(#ps-basin)">
          <motion.g
            initial={{ y: 72 }}
            animate={{ y: at(3) ? 0 : 72 }}
            transition={{ duration: 0.9, ease: [0.33, 1, 0.68, 1] }}
          >
            <rect x="0" y="50" width="320" height="76" fill="url(#ps-water)" opacity="0.92" />
            <rect x="0" y="50" width="320" height="76" fill="url(#ps-depth)" />
            <motion.path
              d={SURFACE}
              transform="translate(0 50)"
              fill="none"
              stroke="#e0f2fe"
              strokeOpacity="0.75"
              strokeWidth="1.2"
              animate={{ x: [0, -40] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
            />
          </motion.g>
        </g>

        {/* 2. Tiled shell */}
        <motion.path
          d={BASIN_OPEN}
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="2.4"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: at(2) ? 1 : 0, opacity: at(2) ? 1 : 0 }}
          transition={{ duration: 0.55, ease: EASE }}
        />
        {/* Grout lines between the tiles */}
        <motion.path
          d={BASIN_OPEN}
          fill="none"
          stroke="#0b1640"
          strokeWidth="2.6"
          strokeDasharray="0.7 5.3"
          initial={{ opacity: 0 }}
          animate={{ opacity: at(2) ? 0.9 : 0 }}
          transition={{ duration: 0.3, delay: at(2) ? 0.45 : 0 }}
        />
        {/* Coping on both edges */}
        {[
          { x: 22, w: 14 },
          { x: 284, w: 16 },
        ].map((c, i) => (
          <motion.rect
            key={c.x}
            x={c.x}
            y={GROUND - 3}
            width={c.w}
            height="3.5"
            rx="1"
            fill="#cbd5e1"
            style={{ originY: 1 }}
            initial={{ scaleY: 0, opacity: 0 }}
            animate={{ scaleY: at(2) ? 1 : 0, opacity: at(2) ? 1 : 0 }}
            transition={{ duration: 0.35, delay: at(2) ? 0.35 + i * 0.08 : 0, ease: EASE }}
          />
        ))}
      </g>

      {/* 0. Blueprint, drawn left to right, gone once the dig starts */}
      <motion.g
        clipPath="url(#ps-blueprint)"
        animate={{ opacity: at(1) ? 0 : 1 }}
        transition={{ duration: 0.4 }}
      >
        <path d={BASIN} fill="#38bdf8" fillOpacity="0.06" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="34" x2="286" y1="122" y2="122" stroke="#38bdf8" strokeOpacity="0.6" strokeWidth="0.6" />
        <line x1="34" x2="34" y1="118" y2="126" stroke="#38bdf8" strokeOpacity="0.6" strokeWidth="0.6" />
        <line x1="286" x2="286" y1="118" y2="126" stroke="#38bdf8" strokeOpacity="0.6" strokeWidth="0.6" />
      </motion.g>

      {/* 1. Soil kicked up by the dig */}
      {at(1) &&
        !at(2) &&
        DIRT.map((p, i) => (
          <motion.circle
            key={i}
            cx={p.x}
            cy={GROUND}
            r="1.6"
            fill="#475a9c"
            initial={{ y: 0, x: 0, opacity: 0 }}
            animate={{ y: [0, -p.h, 2], x: [0, p.dx * 0.6, p.dx], opacity: [0, 1, 0] }}
            transition={{ duration: 0.6, delay: p.d, ease: "easeOut" }}
          />
        ))}

      {/* 4. Finishing touches */}
      <motion.g
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: at(4) ? 1 : 0, y: at(4) ? 0 : 4 }}
        transition={{ duration: 0.4, ease: EASE }}
        stroke="#e2e8f0"
        strokeWidth="1.3"
        strokeLinecap="round"
        fill="none"
      >
        {/* Ladder hooked over the deep-end coping */}
        <path d="M270 74 V40 q0 -5 5 -5 h1 q5 0 5 5 v3" />
        <path d="M262 74 V40 q0 -5 5 -5 h1 q5 0 5 5 v3" strokeOpacity="0.55" />
        <path d="M262 52 h8 M262 62 h8 M262 71 h8" strokeOpacity="0.8" />
      </motion.g>

      {at(4) && (
        <>
          {/* A single drop, and the ring it leaves */}
          <motion.circle
            cx="150"
            r="2"
            fill="#bae6fd"
            initial={{ cy: 6, opacity: 0 }}
            animate={{ cy: [6, 50], opacity: [0, 1, 1, 0] }}
            transition={{ duration: 0.45, ease: "easeIn", times: [0, 0.2, 0.9, 1] }}
          />
          {[0, 0.18].map((d) => (
            <motion.ellipse
              key={d}
              cx="150"
              cy="50"
              fill="none"
              stroke="#e0f2fe"
              strokeWidth="1"
              initial={{ rx: 0, ry: 0, opacity: 0 }}
              animate={{ rx: [0, 34], ry: [0, 4], opacity: [0.9, 0] }}
              transition={{ duration: 0.9, delay: 0.42 + d, ease: "easeOut" }}
            />
          ))}
          {GLINTS.map((g) => (
            <motion.path
              key={g.x}
              d={`M${g.x} ${g.y - 4 * g.s} L${g.x + 1 * g.s} ${g.y - 1 * g.s} L${g.x + 4 * g.s} ${g.y} L${g.x + 1 * g.s} ${g.y + 1 * g.s} L${g.x} ${g.y + 4 * g.s} L${g.x - 1 * g.s} ${g.y + 1 * g.s} L${g.x - 4 * g.s} ${g.y} L${g.x - 1 * g.s} ${g.y - 1 * g.s} Z`}
              fill="#fff"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.2, 0], opacity: [0, 1, 0] }}
              transition={{ duration: 0.9, delay: 0.6 + g.d, ease: "easeOut" }}
            />
          ))}
        </>
      )}
    </svg>
  );
}
