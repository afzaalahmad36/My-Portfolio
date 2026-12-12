/**
 * Qunatelyx mark: a geometric "Q" — a ring with a diagonal tail.
 * Single source of truth, drawn on a 64×64 grid. Used by components/Logo.tsx,
 * the OG/Twitter images, the SVG favicon and the generated PNG icons.
 */
export const MARK = {
  viewBox: 64,
  ring: { cx: 32, cy: 32, r: 15, strokeWidth: 6 },
  tail: { x1: 35, y1: 35, x2: 50.5, y2: 50.5, strokeWidth: 6 },
} as const;

/** Shared gradient box so ring and tail read as one continuous stroke. */
export const MARK_GRADIENT = { x1: 10, y1: 10, x2: 54, y2: 54 } as const;

export const BRAND_COLORS = {
  bg: "#0d0f1a",
  accentFrom: "#a5b0ff",
  accentTo: "#6674ff",
  ink: "#1a1f3a",
} as const;
