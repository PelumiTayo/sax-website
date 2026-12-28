import { socials } from "@/content/site";

/**
 * Instagram's own profile embed: the six latest posts, kept current by
 * Instagram with no key or token. Posts open on Instagram. Its styling can't be
 * changed from here, so the frame is shifted up to show only the posts: the
 * profile bar is 147px tall, or 158px once the frame is 481px wide.
 */
export function InstagramFeed() {
  const profile = socials.find((s) => s.label === "Instagram");
  if (!profile) return null;
  const user = profile.handle.slice(1).toLowerCase();
  return (
    <section className="page-x bg-brown py-16 text-cream lg:py-24">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-5 lg:mb-10">
        <h2 className="type-head">Latest on Instagram</h2>
        <a href={profile.href} target="_blank" rel="noopener noreferrer" className="btn">
          Follow {profile.handle}
        </a>
      </div>
      <div className="@container">
        {/* Two rows of three square posts. */}
        <div className="relative -m-1 h-[calc(66.66cqw+3.33px)] overflow-hidden sm:-m-1.5 sm:h-[calc(66.66cqw+6px)]">
          <iframe
            src={`https://www.instagram.com/${user}/embed/`}
            title="Latest Instagram posts from Lumi Tunes"
            loading="lazy"
            scrolling="no"
            className="-mt-[147px] block h-[calc(100%+147px)] w-full @min-[481px]:-mt-[158px] @min-[481px]:h-[calc(100%+158px)]"
          />
          {/* Brown frames over the posts give each one soft corners and a gap. */}
          <div aria-hidden className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-2">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="overflow-hidden p-1 sm:p-1.5">
                <div className="size-full rounded-xl shadow-[0_0_0_2rem_var(--color-brown)] sm:rounded-3xl" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
