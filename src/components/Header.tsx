"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site, socials } from "@/content/site";
import { cn } from "@/lib/cn";

/** Clear over each page's opening; steps away going down, returns going up. */
export function Header() {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const [scroll, setScroll] = useState<"top" | "down" | "up">("top");

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 80) setScroll("top");
      else if (Math.abs(y - last) > 6) setScroll(y > last ? "down" : "up");
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Navigating closes the menu, including back and forward.
  useEffect(() => menu.current?.close(), [pathname]);

  const tone = nav.find((n) => n.href === pathname)?.tone ?? "light";

  // The homepage banner carries its own links.
  if (pathname === "/") return null;

  return (
    <>
      <header
        className={cn(
          "page-x fixed inset-x-0 top-0 z-30 flex items-center justify-between py-3 transition-[transform,background-color,color] duration-500 ease-breath focus-within:translate-y-0",
          scroll === "down" && "-translate-y-full",
          scroll === "up" ? "bg-black text-cream" : tone === "dark" ? "text-ink" : "text-cream",
        )}
      >
        <Link href="/" className="flex min-h-11 items-center gap-2.5" aria-label={`${site.artistName}, home`}>
          <Image src="/brand/face.webp" alt="" width={320} height={357} unoptimized loading="eager" className="h-12 w-auto" />
          <span className="text-lg font-extrabold tracking-tight">Lumi Tunes</span>
        </Link>
        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex gap-8">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="grid min-h-11 place-items-center text-[0.95rem] font-medium transition-[font-weight] duration-300 hover:font-extrabold aria-[current=page]:font-extrabold"
                >
                  {/* The hidden bold copy reserves width so neighbors hold still. */}
                  <span className="col-start-1 row-start-1">{item.label}</span>
                  <span aria-hidden className="invisible col-start-1 row-start-1 font-extrabold">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <button type="button" onClick={() => menu.current?.showModal()} className="min-h-11 px-1 font-extrabold tracking-tight md:hidden">
          Menu
        </button>
      </header>

      <dialog ref={menu} aria-label="Menu" className="page-x h-dvh w-screen bg-amber py-3 text-ink open:flex open:flex-col">
        <div className="flex h-14 items-center justify-between">
          <span className="text-lg font-extrabold tracking-tight">Lumi Tunes</span>
          <button type="button" onClick={() => menu.current?.close()} className="min-h-11 px-1 font-extrabold tracking-tight">
            Close
          </button>
        </div>
        <nav aria-label="Mobile" className="my-auto">
          <ul>
            {[{ label: "Home", href: "/" }, ...nav].map((item, i) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => menu.current?.close()}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="block py-1 text-[min(17vw,11.5dvh)] leading-[1.02] tracking-[-0.06em]"
                  style={{ fontWeight: 200 + i * 120 }}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="flex gap-6 pb-4">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="link inline-block py-2">{s.label}</a>
            </li>
          ))}
        </ul>
      </dialog>
    </>
  );
}
