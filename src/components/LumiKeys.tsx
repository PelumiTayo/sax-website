"use client";

import { useRef } from "react";
import { letters, LETTERS_VIEWBOX } from "@/lib/letters";
import { playVoice } from "@/lib/voices";

const KEYS = ["L", "U", "M", "I"] as const;
/** Hit areas: x and width, so the gaps inside a letter still play it. */
const SPANS = [[455, 283], [738, 229], [967, 338], [1305, 123]] as const;

/** The logo's four letters as a playable chord. Silent until tapped. */
export function LumiKeys({ className }: { className?: string }) {
  const last = useRef({ voice: -1, at: 0 });
  const hit = (el: SVGGElement, voice: number, at: number) => {
    // A direct press arrives as both "enter" and "down"; sound it once.
    if (last.current.voice === voice && at - last.current.at < 60) return;
    last.current = { voice, at };
    playVoice(voice);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.firstElementChild?.animate(
      [
        { transform: "scale(1.1, 0.8)" },
        { transform: "scale(0.95, 1.12)", offset: 0.35 },
        { transform: "scale(1.02, 0.97)", offset: 0.65 },
        { transform: "none" },
      ],
      { duration: 620, easing: "ease-out" },
    );
  };

  return (
    <svg
      viewBox={LETTERS_VIEWBOX}
      className={className}
      role="group"
      aria-label="LUMI, four playable letters"
      overflow="visible"
    >
      {KEYS.map((key, voice) => {
        const { base, bell, detail } = letters[key];
        return (
          <g
            key={key}
            className="key"
            role="button"
            tabIndex={0}
            aria-label={`Play the ${key}`}
            style={{ animationDelay: `${0.35 + voice * 0.09}s`, cursor: "pointer" }}
            onPointerDown={(e) => {
              // Let touch slide from letter to letter without capturing.
              (e.target as Element).releasePointerCapture?.(e.pointerId);
              hit(e.currentTarget, voice, e.timeStamp);
            }}
            onPointerEnter={(e) => e.buttons > 0 && hit(e.currentTarget, voice, e.timeStamp)}
            onKeyDown={(e) => {
              if (e.repeat || (e.key !== "Enter" && e.key !== " ")) return;
              e.preventDefault();
              hit(e.currentTarget, voice, e.timeStamp);
            }}
          >
            <g fillRule="evenodd">
              <rect x={SPANS[voice][0]} y={voice ? 1050 : 956} width={SPANS[voice][1]} height={voice ? 222 : 316} fill="transparent" />
              {base.map((d) => (
                <path key={d.slice(0, 24)} d={d} fill="var(--color-cream)" />
              ))}
              {bell && <path d={bell} fill="var(--color-brown)" />}
              {detail && <path d={detail} fill="var(--color-amber)" />}
            </g>
          </g>
        );
      })}
    </svg>
  );
}
