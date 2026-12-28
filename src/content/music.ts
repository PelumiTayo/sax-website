/**
 * Discography. `id` is the part after /track/ in a Spotify link.
 * To add a release: drop square cover art in public/artwork and add an entry.
 */
export type Track = { id: string; title: string; artist: string; cover: string };
export type Release = {
  title: string;
  artist: string;
  released: string;
  cover: string;
  coverAlt: string;
  tracks: Track[];
};

const rouge = "/artwork/la-vie-en-rouge.jpg";

export const releases: Release[] = [
  {
    title: "La Vie en Rouge",
    artist: "Lesléy",
    released: "June 2026",
    cover: rouge,
    coverAlt: "Cover of La Vie en Rouge: Lesléy in profile, holding a red rose to his face",
    tracks: [
      { id: "4wDEac88SojFCqFNuDlvV5", title: "Sauvignon Blanc", artist: "Lesléy", cover: rouge },
      { id: "3k6DUcntecsjg78Isowkp5", title: "Summer Love", artist: "Lesléy", cover: rouge },
      { id: "4jioZCCvsfxTJRM8ojWNq1", title: "Take You Away", artist: "Lesléy", cover: rouge },
    ],
  },
];

/** Films. `youtube` opens in the on-site player; `url` links out. */
export type Film = {
  title: string;
  detail: string;
  poster: string;
  youtube?: string;
  url?: string;
  /** Which part of the picture to keep when a tile crops it. */
  focus?: string;
};

export const films: Film[] = [
  {
    title: "Sauvignon Blanc",
    detail: "Visualizer, Lesléy",
    poster: "/artwork/film-sauvignon-blanc.jpg",
    youtube: "muMeqBGAD4g",
    focus: "50% 25%",
  },
  {
    title: "Forgiveness",
    detail: "Asake cover",
    poster: "/artwork/film-forgiveness.jpg",
    youtube: "MJkW_baAtUQ",
    focus: "50% 60%",
  },
  {
    title: "AfroRave",
    detail: "Live",
    poster: "/photos/afrorave-floor.jpg",
    youtube: "jPq56BLsfHU",
  },
  {
    title: "Blessed",
    // \u200b lets the long name wrap on small tiles.
    detail: "with AfroLive\u200bJamsSessions",
    poster: "/artwork/film-blessed.jpg",
    youtube: "zgt4S4hlhJY",
  },
  {
    title: "Dull",
    detail: "Asake cover, TikTok",
    poster: "/photos/rooftop.jpg",
    url: "https://www.tiktok.com/@pelumiumi/video/7586111497101741326",
    focus: "50% 71%",
  },
];
