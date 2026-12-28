"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, site, socials } from "@/content/site";
import { CopyEmail } from "./CopyEmail";
import { Rings } from "./Rings";
import { Swell } from "./Swell";

const big = "inline-block text-[clamp(4.5rem,11.5vw,12rem)] leading-[0.95] tracking-[-0.06em] text-brown";

/** One big invitation, with the logo head coming up like the sun behind it. */
export function Footer() {
  const pathname = usePathname();
  // The homepage is only the banner.
  if (pathname === "/") return null;

  return (
    <footer className="page-x relative isolate overflow-hidden bg-cream pt-14 text-ink lg:flex lg:min-h-[40vw] lg:flex-col lg:pt-20 lg:pb-8">
      {pathname === "/bookings" ? (
        <a href={`mailto:${site.email}`} className={`${big} self-start`}><Swell text="Say hi" /></a>
      ) : (
        <Link href="/bookings" className={`${big} self-start`}><Swell text="Book me" /></Link>
      )}
      <div className="type-note mt-5"><CopyEmail /></div>

      <div className="mt-6 flex flex-col gap-3 text-lg font-bold lg:mt-auto lg:max-w-[46vw] lg:pt-12">
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6">
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href} className="inline-block py-2 transition-colors hover:text-brown"><Swell text={n.label} bold /></Link></li>
            ))}
          </ul>
        </nav>
        <ul className="flex gap-6">
          {socials.map((s) => (
            <li key={s.label}><a href={s.href} target="_blank" rel="noopener noreferrer" className="link inline-block py-2">{s.label}</a></li>
          ))}
        </ul>
        <p className="text-sm font-medium">© {new Date().getFullYear()} {site.realName}</p>
      </div>

      <div aria-hidden className="pointer-events-none relative -z-10 mx-auto mt-8 aspect-[2/1.15] w-full max-w-[34rem] lg:absolute lg:right-[1vw] lg:bottom-0 lg:mt-0 lg:w-[50vw] lg:max-w-none">
        <Rings className="absolute inset-x-0 top-0 w-full" />
        <Image
          src="/brand/head.webp"
          alt=""
          width={1110}
          height={1270}
          unoptimized
          loading="eager"
          className="peek absolute bottom-0 left-1/2 h-auto w-[47%] -translate-x-1/2 translate-y-[20%]"
        />
      </div>
    </footer>
  );
}
