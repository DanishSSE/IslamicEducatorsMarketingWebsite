import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { COURSES } from "./courses";
import * as gallery from "./gallery";
import { HERO_VIDEO_SRC, IMAGES, LOGO } from "./images";
import { aboutMessages } from "./messages/about";
import { campusMessages } from "./messages/campus";
import { commonMessages } from "./messages/common";
import { contactMessages } from "./messages/contact";
import { formMessages } from "./messages/forms";
import { galleryMessages } from "./messages/gallery";
import { homeMessages } from "./messages/home";
import { navigationMessages } from "./messages/navigation";
import { onlineMessages } from "./messages/online";
import { strengthMessages } from "./messages/strengths";
import { FOOTER_LINKS, ONLINE_MENU_LINKS } from "./navigation";
import { ROUTES } from "./routes";
import * as site from "./site";

const content = {
  COURSES,
  gallery,
  site,
  aboutMessages,
  campusMessages,
  commonMessages,
  contactMessages,
  formMessages,
  galleryMessages,
  homeMessages,
  navigationMessages,
  onlineMessages,
  strengthMessages,
};

type Entry = { path: string; key: string; text: string };

/** Every piece of text, with functions filled in with a sample value. */
function* textsIn(value: unknown, path: string, key = ""): Generator<Entry> {
  if (typeof value === "string") {
    yield { path, key, text: value };
  } else if (typeof value === "function") {
    yield* textsIn(value("Sample"), path, key);
  } else if (typeof value === "object" && value !== null) {
    for (const [childKey, child] of Object.entries(value)) {
      yield* textsIn(child, `${path}.${childKey}`, childKey);
    }
  }
}

const entries = [...textsIn(content, "content")];

/* Headings, menu links, buttons and labels start every word with a capital
   letter. Sentences, such as descriptions and notes, stay as they are. */
const HEADING_KEY =
  /^(title|label|lead|emphasis|eyebrow|category|audience)$|(Title|Label|Action|Lead)$|^action$/;
const HEADING_GROUP = /\.(links|columns)\.\w+$/;

const headings = entries.filter(
  ({ key, path }) => HEADING_KEY.test(key) || HEADING_GROUP.test(path),
);

/** Each word starts with a capital, a number or a sign such as "&". */
const isTitleCase = (text: string) =>
  text.split(/\s+/).every((word) => !/^\p{Ll}/u.test(word));

const pathOf = ({ path, text }: Entry) => `${path}: ${text}`;

describe("headings, menu links and buttons", () => {
  it("start every word with a capital letter", () => {
    expect(
      headings.filter(({ text }) => !isTitleCase(text)).map(pathOf),
    ).toEqual([]);
  });

  it("are checked at all", () => {
    expect(headings.length).toBeGreaterThan(90);
  });
});

describe("facts the school has not decided", () => {
  it("promises no free trial and shows no fee amount", () => {
    const promises = entries.filter(({ text }) =>
      /\bfree\b|\bRs\b|\bPKR\b|\$|£|€|\bdiscount/i.test(text),
    );
    expect(promises.map(pathOf)).toEqual([]);
  });
});

describe("links", () => {
  /** The folder of a page, with a course's address under `[slug]`. */
  const pageFile = (href: string) => {
    const isCourse = COURSES.some(({ slug }) => href.endsWith(`/${slug}`));
    const folder = isCourse ? `${ROUTES.online}/[slug]` : href;
    return join(import.meta.dirname, "../app", folder, "page.tsx");
  };

  it("lead from every menu to a page that exists", () => {
    const hrefs = [...FOOTER_LINKS, ...ONLINE_MENU_LINKS].map(
      ({ href }) => href,
    );
    expect(hrefs.filter((href) => !existsSync(pageFile(href)))).toEqual([]);
  });

  it("reach every page from the footer", () => {
    const linked = new Set(FOOTER_LINKS.map(({ href }) => href));
    expect(Object.values(ROUTES).filter((href) => !linked.has(href))).toEqual(
      [],
    );
  });

  it("keep the four course addresses", () => {
    expect(COURSES.map(({ slug }) => slug)).toEqual([
      "nazra",
      "tajweed",
      "hifz",
      "ai-python",
    ]);
  });
});

describe("files", () => {
  it("exist for every picture and the hero video", () => {
    const files = [
      LOGO.src,
      HERO_VIDEO_SRC,
      ...Object.values(IMAGES).map(({ src }) => src),
    ];
    const publicFolder = join(import.meta.dirname, "../../public");
    expect(
      files.filter((file) => !existsSync(join(publicFolder, file))),
    ).toEqual([]);
  });
});
