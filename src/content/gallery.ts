/**
 * Photographs, in wall order. `span` sets the desktop column span out of 12
 * and `start` its first column; `wide` makes it full-width on phones.
 */
export type Photo = {
  src: string;
  /** Which part of the picture to keep when the tile crops it. */
  focus?: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  span: string;
  wide?: boolean;
};

export const photos: Photo[] = [
  { src: "/photos/afrorave-crowd.jpg", alt: "Black and white photograph of Pelumi playing saxophone in the middle of a dancing crowd", caption: "AfroRave", width: 2400, height: 1600, span: "col-span-2 aspect-[3/2] lg:col-span-8 lg:aspect-[16/10]", wide: true },
  { src: "/photos/white-shirt.jpg", alt: "Pelumi playing alto saxophone in a white shirt and black tie, lit in warm gold", caption: "Live", width: 1440, height: 1440, span: "max-lg:aspect-[3/4] lg:col-span-4", focus: "45% 50%" },
  { src: "/photos/rooftop.jpg", alt: "Pelumi playing saxophone on a rooftop at dusk with the city behind", caption: "Rooftop set", width: 908, height: 1544, span: "aspect-[3/4] lg:col-span-4", focus: "50% 75%" },
  { src: "/photos/duo-guitar.jpg", alt: "Pelumi with a saxophone standing beside a seated guitarist in a glass-walled room at night", caption: "Duo with guitar", width: 1800, height: 1920, span: "aspect-[3/4] lg:col-span-4" },
  { src: "/photos/afrorave-profile.jpg", alt: "Pelumi in profile playing a black saxophone under violet light", caption: "AfroRave", width: 1366, height: 2048, span: "aspect-[3/4] lg:col-span-4", focus: "50% 20%" },
  { src: "/photos/afrorave-floor.jpg", alt: "Pelumi lying back on stage playing saxophone beside another performer, seen from above the crowd", caption: "AfroRave", width: 2400, height: 1600, span: "col-span-2 aspect-[3/2] lg:col-span-12 lg:aspect-[2/1]", wide: true },
];
