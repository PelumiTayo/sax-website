"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Film } from "@/content/music";
import { PlayIcon } from "./Player";
import { YouTube } from "./YouTube";

/** Film stills that open a full-screen player. YouTube loads only on click. */
export function Films({ films, layout, className }: { films: Film[]; layout: string[]; className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<Film | null>(null);
  // Drop the video first: the dialog's own close event can arrive late, and
  // the sound would carry on until it did.
  const close = () => {
    setActive(null);
    dialog.current?.close();
  };

  return (
    <>
      <ul className={className}>
        {films.map((film, i) => {
          const still = (
            <>
              <Image
                src={film.poster}
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 65vw"
                style={{ objectPosition: film.focus }}
                className="object-cover transition-transform duration-1000 ease-breath group-hover:scale-105"
              />
              {/* Shade behind the words only, so they read on any picture. */}
              <span className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-black/85 to-transparent" />
              <span className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-3 sm:gap-4 sm:p-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-amber text-ink transition-transform max-[359px]:hidden duration-300 group-hover:scale-110 sm:size-12">
                  <PlayIcon />
                </span>
                <span className="min-w-0">
                  <span className="block leading-tight font-extrabold tracking-tight sm:text-xl">{film.title}</span>
                  <span className="block text-[0.8rem] leading-snug sm:text-base">{film.detail}</span>
                </span>
              </span>
            </>
          );
          const tile = "group relative block size-full overflow-hidden rounded-2xl bg-ink text-left after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:border after:border-cream/20 sm:rounded-3xl";
          return (
            <li key={film.title + film.detail} className={layout[i]}>
              {film.youtube ? (
                <button
                  type="button"
                  className={tile}
                  aria-label={`Watch ${film.title}, ${film.detail}`}
                  onClick={() => {
                    setActive(film);
                    dialog.current?.showModal();
                  }}
                >
                  {still}
                </button>
              ) : (
                <a href={film.url} target="_blank" rel="noopener noreferrer" className={tile} aria-label={`Watch ${film.title}, ${film.detail} (opens in a new tab)`}>
                  {still}
                </a>
              )}
            </li>
          );
        })}
      </ul>
      <dialog
        ref={dialog}
        aria-label={active ? `${active.title} film` : "Film"}
        onCancel={() => setActive(null)}
        onClose={() => setActive(null)}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="h-dvh w-screen bg-black p-4 text-cream open:grid open:place-items-center sm:p-14"
      >
        {active?.youtube && (
          <YouTube
            key={active.youtube}
            id={active.youtube}
            title={`${active.title}, ${active.detail}`}
            className="aspect-video max-h-full w-full max-w-[calc((100dvh-7rem)*16/9)]"
          />
        )}
        <button type="button" autoFocus onClick={close} className="absolute top-3 right-4 min-h-11 px-2 font-bold">
          Close
        </button>
      </dialog>
    </>
  );
}
