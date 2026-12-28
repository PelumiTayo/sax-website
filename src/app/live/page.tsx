import type { Metadata } from "next";
import Image from "next/image";
import { Dates, sortShows } from "@/components/Dates";
import { Swell } from "@/components/Swell";
import { shows } from "@/content/shows";

export const metadata: Metadata = {
  title: "Live",
  description: "Lumi Tunes on stage: upcoming dates, past shows and photographs from festivals, clubs and rooftops.",
  alternates: { canonical: "/live" },
};

/** Re-render daily so dates move from upcoming to past on their own. */
export const revalidate = 86400;

export default function Live() {
  const { upcoming, past } = sortShows(shows);
  const posters = past.flatMap((s) => (s.poster ? [s.poster] : []));

  return (
    <>
      <section className="relative isolate flex min-h-[78svh] flex-col justify-end overflow-hidden bg-black">
        <Image src="/photos/afrorave-crowd.jpg" alt="Black and white photograph of Pelumi with a saxophone in the middle of a dancing crowd" fill preload sizes="100vw" className="-z-10 object-cover object-[36%_40%]" />
        {/* Keeps the menu readable over the bright parts of the photograph. */}
        <div className="absolute inset-x-0 top-0 -z-10 h-36 bg-linear-to-b from-black/80 to-transparent" />
        <h1 className="type-title page-x pb-8"><Swell text="Live" /></h1>
      </section>

      <section className="page-x bg-black py-16 lg:py-24">
        {upcoming.length > 0 ? (
          <>
            <h2 className="type-head mb-10">Upcoming</h2>
            <Dates list={upcoming} upcoming />
          </>
        ) : (
          <p className="type-prose">
            No upcoming dates listed. New ones go up here and on{" "}
            <a className="link" href="https://instagram.com/Lumi__Tunes" target="_blank" rel="noopener noreferrer">Instagram</a>.
          </p>
        )}
        <h2 className="type-head mt-14 mb-8">Past shows</h2>
        <Dates list={past} />
        <div className="mt-16 flex gap-3 lg:ml-[33%]">
          {posters.map((p) => (
            <Image key={p.src} {...p} alt={p.alt} sizes="(max-width: 1024px) 50vw, 33vw" style={{ flexGrow: p.width / p.height }} className="h-auto w-0 basis-0 rounded-2xl sm:rounded-3xl" />
          ))}
        </div>
      </section>

    </>
  );
}
