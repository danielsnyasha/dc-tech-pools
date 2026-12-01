import { cn } from "@/lib/utils";

type WaterLoaderProps = {
  /** Announced to screen readers and shown beneath the ring. */
  label?: string;
  size?: "sm" | "md" | "lg";
  /** Fill the viewport (or the given min-height) and centre the loader. */
  fullscreen?: boolean;
  className?: string;
};

const SIZES = {
  sm: "w-10 h-10",
  md: "w-16 h-16",
  lg: "w-24 h-24",
};

/**
 * A ring of the brand gradient with water rocking inside it.
 *
 * Pure CSS so it works in server components such as loading.tsx, where it
 * appears before any JavaScript has run.
 */
export default function WaterLoader({
  label = "Loading",
  size = "md",
  fullscreen = false,
  className,
}: WaterLoaderProps) {
  const ring = (
    <div
      role="status"
      aria-live="polite"
      className={cn("flex flex-col items-center gap-4", className)}
    >
      <div
        className={cn("relative rounded-full p-[2px]", SIZES[size])}
        style={{ background: "var(--water-gradient)" }}
      >
        <div className="relative h-full w-full overflow-hidden rounded-full bg-white dark:bg-slate-950">
          <div className="water-bob absolute inset-0">
            {/* Back swell: paler, drifting the other way, for depth. */}
            <div
              className="wave-surface wave-surface--back absolute inset-0 -translate-y-[8%] opacity-40"
              style={{ background: "var(--water-gradient)", ["--wave-w" as string]: "48px" }}
            />
            <div
              className="wave-surface absolute inset-0"
              style={{ background: "var(--water-gradient)", ["--wave-w" as string]: "40px" }}
            />
          </div>
          {/* Highlight on the glass. */}
          <div className="pointer-events-none absolute left-[22%] top-[14%] h-[22%] w-[22%] rounded-full bg-white/50 blur-[2px]" />
        </div>
      </div>
      <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
        {label}
        <span aria-hidden>…</span>
      </span>
    </div>
  );

  if (!fullscreen) return ring;

  return <div className="flex min-h-[60vh] w-full items-center justify-center">{ring}</div>;
}
