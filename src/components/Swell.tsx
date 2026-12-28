"use client";

import { useRef } from "react";

const MIN = 200;
const MAX = 800;

/**
 * Type with dynamics: letters that swell from thin to ExtraBold like a
 * crescendo. A mouse moving across carries the loudest point along. At rest the
 * line runs thin to bold, or stays bold throughout with `bold`.
 */
export function Swell({ text, bold }: { text: string; bold?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const rest = (i: number) =>
    bold ? MAX : Math.round(MIN + (MAX - MIN) * Math.min(1, (i + 0.35) / (text.length - 1)));
  const letters = () => [...(ref.current?.children ?? [])] as HTMLElement[];

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const boxes = letters().map((el) => el.getBoundingClientRect());
    letters().forEach((el, i) => {
      const b = boxes[i];
      const d = Math.hypot(e.clientX - (b.x + b.width / 2), e.clientY - (b.y + b.height / 2));
      const near = Math.exp(-((d / (b.height * (bold ? 0.7 : 1.3))) ** 2));
      el.style.fontWeight = String(Math.round(MIN + (MAX - MIN) * near));
    });
  };

  return (
    <>
      <span className="sr-only">{text}</span>
      <span
        ref={ref}
        aria-hidden
        className="swell inline-block whitespace-pre"
        onPointerMove={move}
        onPointerLeave={() => letters().forEach((el, i) => (el.style.fontWeight = String(rest(i))))}
      >
        {[...text].map((letter, i) => (
          <span key={i} style={{ fontWeight: rest(i) }}>{letter}</span>
        ))}
      </span>
    </>
  );
}
