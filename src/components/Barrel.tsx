import barril from "@/assets/barril-alma.png.asset.json";

/** Barril de madera de la entrada. */
export function Barrel({ className }: { className?: string }) {
  return (
    <img
      src={barril.url}
      alt=""
      width={266}
      height={266}
      fetchPriority="high"
      draggable={false}
      className={className}
    />
  );
}
