/** Every path in the website. Link to pages through this, never by text. */
export const ROUTES = {
  home: "/",
  about: "/about",
  campus: "/campus",
  gallery: "/gallery",
  online: "/online",
  admissions: "/admissions",
  contact: "/contact",
} as const;

/** Places on a page that a link can jump to. */
export const ANCHORS = {
  mainContent: "main-content",
  trialClass: "trial-class",
} as const;

export const onlineCoursePath = (slug: string) => `${ROUTES.online}/${slug}`;
