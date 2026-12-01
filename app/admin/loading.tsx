import WaterLoader from "@/components/WaterLoader";

/** Shown inside the admin shell while a portal page loads. */
export default function AdminLoading() {
  return <WaterLoader fullscreen size="lg" label="Loading" />;
}
