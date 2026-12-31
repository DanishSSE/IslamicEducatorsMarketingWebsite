export type SiteImage = { src: string; alt: string };

/* Illustrations, not photos of the school. Never use one where a visitor
   would take it for our campus: use the photo placeholder there. */
export const IMAGES = {
  books: {
    src: "/images/books-still.webp",
    alt: "An open notebook and a stack of books on a sunlit wooden table",
  },
  computers: {
    src: "/images/computer-lab.webp",
    alt: "Rows of desktop computers and green chairs in an empty room",
  },
  quranOpen: {
    src: "/images/quran-open.webp",
    alt: "An open Quran resting on a carved wooden book stand",
  },
  quranTajweed: {
    src: "/images/quran-tajweed.webp",
    alt: "An open Quran page with coloured tajweed markings on a wooden stand",
  },
  hifzBooks: {
    src: "/images/hifz-books.webp",
    alt: "A row of green and cream books beside a closed Quran and wooden book stand",
  },
} as const satisfies Record<string, SiteImage>;

export const LOGO = { src: "/logo.png", width: 307, height: 315 } as const;

export const HERO_VIDEO_SRC = "/hero.mp4";
