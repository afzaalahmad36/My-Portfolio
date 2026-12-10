/** Grid-paper background that fades out at the edges instead of ending in a hard line. */
export default function GridBackdrop({ both = false }: { both?: boolean }) {
  const mask = both
    ? "linear-gradient(to bottom, transparent, #000 30%, #000 70%, transparent)"
    : "linear-gradient(to bottom, #000 55%, transparent)";
  return (
    <div
      aria-hidden="true"
      className="grid-bg absolute inset-0 pointer-events-none"
      style={{ maskImage: mask, WebkitMaskImage: mask }}
    />
  );
}
