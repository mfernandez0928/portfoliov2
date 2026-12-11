// Hex copies of brand.css for places CSS variables can't reach (canvas, <meta theme-color>).
// Keep identical in markdev-portfolio and ferruleops-website.
export const brand = {
  bg: "#0b0e10",
  panel: "#111518",
  card: "#151a1d",
  line: "#242c31",
  fg: "#eef2f4",
  muted: "#9aa6ae",
  dim: "#7f8a92",
  accent: "#3ddc84",
  ink: "#06170d",
  accentBg: "#13201a",
} as const;

/** `rgba()` string for a brand hex color at the given alpha. */
export function alpha(hex: string, a: number): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
}
