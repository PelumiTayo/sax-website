import type { Metadata } from "next";
import { GalleryWall } from "@/components/GalleryWall";
import { Swell } from "@/components/Swell";
import { photos } from "@/content/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photographs of Lumi Tunes on stage.",
  alternates: { canonical: "/gallery" },
};

export default function Gallery() {
  return (
    <>
      <section className="page-x bg-black pt-24 pb-16 lg:pt-28 lg:pb-24">
        <h1 className="type-title mb-8 lg:mb-12"><Swell text="Gallery" /></h1>
        <GalleryWall photos={photos} />
      </section>
    </>
  );
}
