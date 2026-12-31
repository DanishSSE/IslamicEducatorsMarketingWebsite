import type { Metadata } from "next";
import { SITE } from "@/constants/site";

type PageText = { title: string; description: string };

export const HOME_TITLE = `${SITE.name} | ${SITE.tagline}`;

/** A page's `openGraph` replaces the layout's whole object, so every page
    repeats the shared part here and shared links show their own page. */
const openGraph = ({ title, description }: PageText) => ({
  type: "website" as const,
  siteName: SITE.name,
  title,
  description,
});

export function pageMetadata({ title, description }: PageText): Metadata {
  return { title, description, openGraph: openGraph({ title, description }) };
}

export const homeMetadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: SITE.description,
  openGraph: openGraph({ title: HOME_TITLE, description: SITE.description }),
};
