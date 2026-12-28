/** The brand's wavy ring as an SVG path: a sine wave bent into a circle. */
export function wavePath(
  radius: number,
  { lobes = 12, depth = 0.045, phase = 0, energy = 0, mode = 24, shift = 0 } = {},
) {
  const steps = 300;
  let d = "";
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const r =
      radius *
      (1 + depth * Math.cos(lobes * a + phase) + energy * 0.035 * Math.sin(mode * a + shift));
    d += `${i ? "L" : "M"}${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`;
  }
  return `${d}Z`;
}
