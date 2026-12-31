import { IMAGES, type SiteImage } from "./images";

export type Course = {
  slug: string;
  title: string;
  category: string;
  tagline: string;
  audience: string;
  image: SiteImage;
  who: readonly string[];
  outcomes: readonly string[];
  /** Something the student must have, such as a laptop. */
  requirement?: string;
  description: string;
};

const TAUGHT_LIVE = "Live online classes taught by our own teachers";

/** The online courses, in the order the menus and pages show them. */
export const COURSES: readonly Course[] = [
  {
    slug: "nazra",
    title: "Quran Nazra",
    category: "Quran",
    tagline: "Correct Quran reading from the basics.",
    audience: "Children And Adults · Male And Female",
    image: IMAGES.quranOpen,
    who: [
      "Children and adults",
      "Male and female students",
      "From beginner level",
    ],
    outcomes: [
      "Correct Quran reading from the basics",
      "A beginner-level starting point",
      TAUGHT_LIVE,
    ],
    description:
      "Quran Nazra for children and adults, male and female, from beginner level. Learn correct Quran reading from the basics live online with Islamic Educators.",
  },
  {
    slug: "tajweed",
    title: "Quran With Tajweed",
    category: "Quran",
    tagline: "Tajweed rules, correct pronunciation and recitation.",
    audience: "Children And Adults · Beginner Level",
    image: IMAGES.quranTajweed,
    who: ["Children and adults", "From beginner level"],
    outcomes: [
      "Tajweed rules",
      "Correct pronunciation and recitation",
      TAUGHT_LIVE,
    ],
    description:
      "Learn tajweed rules, correct pronunciation and recitation online with Islamic Educators. For children and adults from beginner level.",
  },
  {
    slug: "hifz",
    title: "Quran Hifz",
    category: "Quran",
    tagline: "Structured memorisation with guided revision.",
    audience: "Children And Adults",
    image: IMAGES.hifzBooks,
    who: ["Children and adults"],
    outcomes: ["Structured memorisation", "Guided revision", TAUGHT_LIVE],
    description:
      "Quran Hifz online with Islamic Educators: structured memorisation with guided revision, taught live for children and adults.",
  },
  {
    slug: "ai-python",
    title: "Generative And Agentic AI With Python",
    category: "Technology",
    tagline:
      "A 36-month structured course from Python basics to generative AI and AI agents.",
    audience: "Ages About 12–18 · 36 Months",
    image: IMAGES.computers,
    who: ["Ages about 12–18"],
    outcomes: [
      "A 36-month structured course",
      "From Python basics to generative AI and AI agents",
      "Practical projects, briefings, demonstrations and hands-on labs",
      TAUGHT_LIVE,
    ],
    requirement: "Each student needs a laptop.",
    description:
      "A 36-month structured course for ages about 12–18, from Python basics to generative AI and AI agents, with practical projects, briefings, demonstrations and hands-on labs.",
  },
];

export const findCourse = (slug: string) =>
  COURSES.find((course) => course.slug === slug);
