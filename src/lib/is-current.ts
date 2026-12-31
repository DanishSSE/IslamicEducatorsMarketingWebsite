import { ROUTES } from "@/constants/routes";

/** Whether a page is the link's page, or sits under it. */
export function isInSection(pathname: string, href: string) {
  if (href === ROUTES.home) return pathname === ROUTES.home;
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** The `aria-current` value of a menu link. */
export const ariaCurrent = (pathname: string, href: string) =>
  pathname === href ? "page" : undefined;
