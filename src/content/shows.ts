/**
 * Live dates. Add a show once: it lists as upcoming until its date passes,
 * then moves to the archive. Real events only.
 */
export type Show = {
  date: string; // "YYYY-MM-DD"
  title: string;
  venue?: string;
  city: string;
  ticketUrl?: string;
  poster?: { src: string; alt: string; width: number; height: number };
};

export const shows: Show[] = [
  { date: "2026-11-14", title: "AfroLiveJamsSessions", city: "Seattle, WA" },
  {
    // The poster prints 2 October; the previous site listed 4 October. Past
    // shows display month and year only, so confirm the day if that changes.
    date: "2026-10-04",
    title: "Music & Comedy 2.0",
    venue: "Kingsway Kourt",
    city: "Niles, IL",
    poster: {
      src: "/photos/poster-music-comedy.jpg",
      alt: "Poster for Music & Comedy 2.0 at Kingsway Kourt, billed as Pelumi Sax",
      width: 1283,
      height: 1851,
    },
  },
  {
    date: "2026-09-26",
    title: "Choma Festival",
    venue: "Magnuson Park Amphitheater, with Afro Live Sessions",
    city: "Seattle, WA",
    poster: {
      src: "/photos/poster-choma.jpg",
      alt: "Poster for Choma Festival 2026 with Afro Live Sessions as guest star",
      width: 1284,
      height: 2282,
    },
  },
  {
    date: "2026-09-11",
    title: "AfroLiveJamsSessions",
    venue: "Fremont Fridays",
    city: "Seattle, WA",
  },
];
