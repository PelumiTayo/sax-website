# Lumi Tunes

The website of Pelumi Tayo-Orisadare, saxophonist. Next.js 16, TypeScript and
Tailwind v4. See [`DESIGN.md`](./DESIGN.md) for the creative direction.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build and type check
```

## Updating it

Everything you would edit lives in `src/content/`.

| File | Controls |
| --- | --- |
| `site.ts` | Name, email, socials, navigation, booking form key |
| `music.ts` | Releases (Spotify track ids and cover art) and films (YouTube ids) |
| `shows.ts` | Live dates. Upcoming dates move to the archive on their own |
| `gallery.ts` | Photographs, captions and layout |
| `about.ts` | Your story |
| `booking.ts` | Inquiry types and ways to work together |

Photos go in `public/photos` (2400px on the long edge is plenty), cover art and
film stills in `public/artwork`, logo and cutouts in `public/brand`. The original
camera files are still in `public/gallery` and `public/media`; no page uses them.

## Booking form

Inquiries are emailed through [Web3Forms](https://web3forms.com) using the access
key in `site.ts`. That key is meant to be public.
