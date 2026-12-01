import WaterLoader from "@/components/WaterLoader";

export default function Loading() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white dark:bg-slate-950">
      <WaterLoader size="lg" label="Loading" />
    </div>
  );
}
