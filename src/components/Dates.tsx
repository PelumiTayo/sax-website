import type { Show } from "@/content/shows";

function when(date: string, withDay: boolean) {
  return new Intl.DateTimeFormat("en-US", {
    ...(withDay && { day: "numeric" }),
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}

/** Split shows around today, soonest and most recent first. */
export function sortShows(shows: Show[]) {
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "America/Los_Angeles" });
  return {
    upcoming: shows.filter((s) => s.date >= today).sort((a, b) => a.date.localeCompare(b.date)),
    past: shows.filter((s) => s.date < today).sort((a, b) => b.date.localeCompare(a.date)),
  };
}

export function Dates({ list, upcoming }: { list: Show[]; upcoming?: boolean }) {
  return (
    <ul className="border-t border-cream/40">
      {list.map((s) => (
        <li key={s.date + s.title} className="grid gap-x-6 gap-y-1 border-b border-cream/40 py-5 lg:grid-cols-12 lg:items-baseline">
          <time dateTime={upcoming ? s.date : s.date.slice(0, 7)} className="type-note lg:col-span-3">{when(s.date, !!upcoming)}</time>
          <h3 className="text-[clamp(1.4rem,2.2vw,2.1rem)] leading-tight font-extrabold tracking-[-0.04em] lg:col-span-5">{s.title}</h3>
          <p className="type-note lg:col-span-4">
            {s.venue && <>{s.venue}<br /></>}
            {s.city}
            {upcoming && s.ticketUrl && (
              <> <a className="link font-bold" href={s.ticketUrl} target="_blank" rel="noopener noreferrer">Tickets</a></>
            )}
          </p>
        </li>
      ))}
    </ul>
  );
}
