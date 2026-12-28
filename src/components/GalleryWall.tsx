"use client";

import Image, { getImageProps } from "next/image";
import { useRef, useState } from "react";
import type { Photo } from "@/content/gallery";

export function GalleryWall({ photos }: { photos: Photo[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const swipe = useRef<number | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const step = (by: number) => setIndex((i) => (i === null ? i : (i + by + photos.length) % photos.length));
  const active = index === null ? null : photos[index];
  // The small version shows at once, underneath, while the large one arrives.
  const preview = active && getImageProps({ src: active.src, alt: "", width: 640, height: 640 }).props.src;

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-12">
        {photos.map((p, i) => (
          <li key={p.src} className={p.span}>
            <button
              type="button"
              aria-label={`Enlarge: ${p.alt}`}
              onClick={() => {
                setIndex(i);
                dialog.current?.showModal();
              }}
              className="group relative block size-full overflow-hidden rounded-2xl bg-ink text-left after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-cream/20 sm:rounded-3xl"
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                loading={i < 2 ? "eager" : "lazy"}
                sizes={p.wide ? "(max-width: 1024px) 100vw, 75vw" : "(max-width: 1024px) 50vw, 40vw"}
                style={{ objectPosition: p.focus }}
                className="object-cover transition-transform duration-1000 ease-breath group-hover:scale-[1.04]"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label="Photograph viewer"
        onClose={() => setIndex(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="h-dvh w-screen bg-black text-cream open:flex open:flex-col"
      >
        {active && index !== null && (
          <>
            <div
              className="relative min-h-0 flex-1 touch-pan-y bg-contain bg-center bg-no-repeat"
              style={{ backgroundImage: `url("${preview}")` }}
              onPointerDown={(e) => (swipe.current = e.clientX)}
              onPointerUp={(e) => {
                const moved = e.clientX - (swipe.current ?? e.clientX);
                if (Math.abs(moved) > 50) step(moved < 0 ? 1 : -1);
                swipe.current = null;
              }}
            >
              <Image key={active.src} src={active.src} alt={active.alt} fill sizes="100vw" draggable={false} className="object-contain select-none" />
            </div>
            <div className="page-x flex items-center justify-between gap-4 py-3">
              <p className="type-note" aria-live="polite">
                {active.caption}, {index + 1} of {photos.length}
              </p>
              <div className="flex gap-5 font-bold">
                <button type="button" onClick={() => step(-1)} className="min-h-11">Back</button>
                <button type="button" autoFocus onClick={() => step(1)} className="min-h-11">Next</button>
                <button type="button" onClick={() => dialog.current?.close()} className="min-h-11">Close</button>
              </div>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
