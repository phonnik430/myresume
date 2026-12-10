/** Parse a stat string like "5+" or "4" into a number + trailing suffix. */
export function parseCount(s: string): { n: number; suffix: string } {
  const m = /^(\d+)(.*)$/.exec(s.trim());
  if (!m) return { n: 0, suffix: s };
  return { n: Number(m[1]), suffix: m[2] };
}