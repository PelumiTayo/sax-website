"use client";

import { useEffect, useRef } from "react";
import { readPulse } from "@/lib/voices";
import { wavePath } from "@/lib/wave";

const COLORS = ["var(--color-brown)", "var(--color-amber)", "var(--color-brown)", "var(--color-amber)"];
const radius = (i: number) => 480 * (1 - i * 0.14);

/** The brand's wavy rings. They turn slowly and vibrate with music. */
export function Rings({ className }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const paths = [...svg.querySelectorAll("path")];
    let frame = 0;
    const draw = (now: number) => {
      const { energy, mode } = readPulse(now);
      paths.forEach((path, i) => {
        const phase = (now / 2600) * (i % 2 ? -1 : 1);
        path.setAttribute("d", wavePath(radius(i), { phase, energy, mode, shift: now / 45 + i }));
      });
      frame = requestAnimationFrame(draw);
    };
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(draw);
    });
    seen.observe(svg);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <svg ref={ref} viewBox="-520 -520 1040 1040" aria-hidden className={className}>
      {COLORS.map((fill, i) => (
        <path key={i} d={wavePath(radius(i))} fill={fill} />
      ))}
    </svg>
  );
}
