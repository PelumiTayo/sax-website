import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LumiKeys } from "@/components/LumiKeys";
import { Rings } from "@/components/Rings";
import { Swell } from "@/components/Swell";
import { nav, site } from "@/content/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const note = "Tap the letters. Four notes, one chord, and it changes when you've played them all.";

/** One banner and nothing else: the header and footer are hidden here too. */
export default function Home() {
  return (
    <section className="relative isolate h-svh min-h-[34rem] wide:min-h-[20rem] overflow-hidden bg-amber text-ink">
      <h1 className="sr-only">{site.artistName}: {site.realName}, saxophonist</h1>
      <div className="page-x absolute top-3 left-0 flex items-center gap-2.5 wide:top-5">
        <Image src="/brand/face.webp" alt="" width={320} height={357} unoptimized loading="eager" className="h-12 w-auto lg:h-16" />
        <p className="leading-tight tracking-tight">
          <span className="block text-lg font-extrabold lg:text-2xl">{site.artistName}</span>
          <span className="block text-[0.95rem] font-medium lg:text-base wide:max-lg:max-w-28">{site.realName}</span>
        </p>
      </div>
      <p className="type-note page-x absolute top-[6.25rem] left-0 hidden box-content [@media(max-height:32rem)]:hidden! max-w-[9.5rem] text-balance wide:block xl:max-w-[14rem]">{note}</p>
      <div className="absolute top-[33svh] left-1/2 -z-10 w-[min(100vw,42svh)] -translate-x-1/2 -translate-y-1/2 wide:top-[45svh] wide:left-[46%] wide:w-[80svh]">
        <Rings className="block w-full" />
      </div>
      <Image
        src="/brand/head.webp"
        alt="Illustrated portrait of Pelumi from the Lumi Tunes logo"
        width={1110}
        height={1270}
        preload
        unoptimized
        className="pointer-events-none absolute top-[33svh] left-1/2 h-[min(32svh,76vw)] w-auto max-w-none -translate-x-1/2 -translate-y-1/2 wide:top-[39svh] wide:left-[46%] wide:h-[63svh]"
      />
      <nav
        aria-label="Quick links"
        className="absolute inset-x-0 bottom-[calc(31vw+2.5rem)] px-5 wide:inset-x-auto wide:top-[8svh] wide:right-[max(3rem,5vw)] wide:bottom-auto wide:px-0"
      >
        <ul className="flex flex-wrap justify-center gap-x-6 text-[min(1.6rem,3.5svh)] font-extrabold tracking-[-0.045em] wide:flex-col wide:items-center wide:gap-1 wide:text-[min(3.1vw,6.4svh)]">
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="inline-block py-1 transition-colors duration-200 hover:text-brown wide:leading-[1.25]"><Swell text={item.label} bold /></Link>
            </li>
          ))}
        </ul>
        <p className="type-note mx-auto mt-1 max-w-[21rem] text-center text-[0.95rem] text-balance wide:hidden">{note}</p>
      </nav>
      <LumiKeys className="absolute inset-x-0 bottom-5 mx-auto w-[94vw] touch-none select-none wide:bottom-7 wide:w-[min(94vw,140svh)]" />
    </section>
  );
}
