"use client";

import Image from "next/image";
import type { Release, Track } from "@/content/music";
import { cn } from "@/lib/cn";
import { wavePath } from "@/lib/wave";
import { PlayIcon, usePlayer } from "./Player";

/** A sleeve with the brand's wavy disc inside. The disc turns while it plays. */
export function Record({ release, sizes, className }: { release: Release; sizes: string; className?: string }) {
  const { track, playing } = usePlayer();
  const current = release.tracks.some((t) => t.id === track?.id);
  return (
    <div className={cn("record relative", className)} data-current={current} data-playing={current && playing}>
      <div className="disc absolute inset-[3%]" aria-hidden>
        <svg viewBox="-510 -510 1020 1020" className="size-full">
          <path d={wavePath(470, { lobes: 14, depth: 0.035 })} fill="var(--color-ink)" />
          <path d={wavePath(390, { lobes: 14, depth: 0.03 })} fill="var(--color-brown)" />
          <path d={wavePath(310, { lobes: 14, depth: 0.03 })} fill="var(--color-ink)" />
          <path d={wavePath(170, { lobes: 14, depth: 0.05 })} fill="var(--color-amber)" />
          <circle r="22" fill="var(--color-cream)" />
        </svg>
      </div>
      <Image src={release.cover} alt={release.coverAlt} width={640} height={640} sizes={sizes} className="relative aspect-square w-full rounded-2xl object-cover sm:rounded-3xl" />
    </div>
  );
}

export function TrackButton({ track, className }: { track: Track; className?: string }) {
  const { track: current, playing, toggle } = usePlayer();
  const on = current?.id === track.id && playing;
  return (
    <button
      type="button"
      onClick={() => toggle(track)}
      aria-label={`${on ? "Pause" : "Play"} ${track.title} by ${track.artist}`}
      className={cn("group flex w-full items-center gap-[0.35em] text-left transition-[font-weight] duration-300 hover:font-extrabold", on ? "font-extrabold" : "font-light", className)}
    >
      <span className="text-[0.55em]">
        <PlayIcon paused={on} />
      </span>
      <span>{track.title}</span>
    </button>
  );
}
