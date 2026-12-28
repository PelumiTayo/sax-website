import type { Metadata } from "next";
import Image from "next/image";
import { Swell } from "@/components/Swell";
import { statement, story } from "@/content/about";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: "Pelumi Tayo-Orisadare, Lumi Tunes: a saxophonist from Lagos, based in Seattle.",
  alternates: { canonical: "/about" },
};

const passages = [story.father, story.lagos, story.afrobeats, story.band, { lead: story.joy, body: "" }, story.next];

export default function About() {
  return (
    <>
      <section className="grid bg-black lg:grid-cols-2">
        <div className="lg:sticky lg:top-0 lg:h-svh">
          <Image src="/photos/white-shirt.jpg" alt="Pelumi playing alto saxophone in a white shirt and black tie, lit in warm gold" width={1440} height={1440} preload sizes="(max-width: 1024px) 100vw, 50vw" className="h-full w-full object-cover max-lg:max-h-[80svh]" />
        </div>
        <div className="page-x py-12 lg:py-28">
          <h1 className="type-title"><Swell text="About" /></h1>
          <p className="type-prose mt-8"><span className="lead">{site.realName}</span> {statement}</p>
          {passages.map((p) => (
            <p key={p.lead} className="type-prose mt-8"><span className="lead">{p.lead}</span> {p.body}</p>
          ))}
          <a href={story.band.href} target="_blank" rel="noopener noreferrer" className="link mt-8 inline-block py-2 font-bold">AfroLiveJamsSessions on Instagram</a>
        </div>
      </section>
    </>
  );
}
