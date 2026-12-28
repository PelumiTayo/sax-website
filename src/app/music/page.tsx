import type { Metadata } from "next";
import { Films } from "@/components/Films";
import { InstagramFeed } from "@/components/InstagramFeed";
import { Record, TrackButton } from "@/components/Records";
import { Swell } from "@/components/Swell";
import { films, releases } from "@/content/music";

export const metadata: Metadata = {
  title: "Music",
  description: "Records, covers and live videos featuring Lumi Tunes on saxophone, including Sauvignon Blanc, Summer Love and Take You Away with Lesléy.",
  alternates: { canonical: "/music" },
};

export default function Music() {
  return (
    <>
      <section className="overflow-hidden bg-cream pt-24 pb-16 text-brown lg:pt-28 lg:pb-24">
        <h1 className="type-title page-x"><Swell text="Music" /></h1>
        <div className="page-x mt-10 space-y-16 lg:mt-14 lg:space-y-24">
          {releases.map((r) => (
            <article key={r.title} className="grid items-end gap-10 lg:grid-cols-12 lg:gap-6">
              <Record
                release={r}
                sizes="(max-width: 1024px) 72vw, 30vw"
                className="w-[72%] lg:col-span-4 lg:w-[86%]"
              />
              <div className="lg:col-span-8 lg:pl-6">
                <h2 className="type-prose text-ink">
                  <span className="lead">{r.title}</span> by {r.artist}. {r.released}. Saxophone, Lumi Tunes.
                </h2>
                <ul className="mt-5">
                  {r.tracks.map((t) => (
                    <li key={t.id}>
                      <TrackButton track={t} className="py-2 text-[clamp(2.1rem,5vw,5rem)] leading-none tracking-[-0.06em]" />
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <InstagramFeed />

      <section id="covers" className="page-x bg-black py-16 lg:py-24">
        <h2 className="type-head">Covers</h2>
        <Films
          films={films}
          layout={[
            "col-span-2 aspect-video lg:col-span-8",
            "max-lg:aspect-square lg:col-span-4",
            "aspect-square lg:col-span-4 lg:aspect-[4/3]",
            "aspect-square lg:col-span-4 lg:aspect-[4/3]",
            "aspect-square lg:col-span-4 lg:aspect-[4/3]",
          ]}
          className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-12"
        />
      </section>

    </>
  );
}
