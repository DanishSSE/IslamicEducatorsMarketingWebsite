import { COURSES } from "./courses";
import { navigationMessages } from "./messages/navigation";
import { onlineCoursePath, ROUTES } from "./routes";

export type NavLink = { href: string; label: string; description?: string };

const { links } = navigationMessages;

/** The menu before "Online Courses", which opens its own list. */
export const LEADING_LINKS: readonly NavLink[] = [
  { href: ROUTES.home, label: links.home },
  { href: ROUTES.about, label: links.about },
  { href: ROUTES.campus, label: links.campus },
  { href: ROUTES.gallery, label: links.gallery },
];

export const TRAILING_LINKS: readonly NavLink[] = [
  { href: ROUTES.contact, label: links.contact },
];

export const COURSE_LINKS: readonly NavLink[] = COURSES.map((course) => ({
  href: onlineCoursePath(course.slug),
  label: course.title,
  description: course.tagline,
}));

/** The list under "Online Courses" in the desktop menu. */
export const ONLINE_MENU_LINKS: readonly NavLink[] = [
  {
    href: ROUTES.online,
    label: links.allOnline,
    description: navigationMessages.allOnlineDescription,
  },
  ...COURSE_LINKS,
];

export const FOOTER_LINKS: readonly NavLink[] = [
  ...LEADING_LINKS,
  { href: ROUTES.online, label: links.online },
  { href: ROUTES.admissions, label: links.admissions },
  ...TRAILING_LINKS,
];
