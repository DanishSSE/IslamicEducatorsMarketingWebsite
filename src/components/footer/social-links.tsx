import type { ReactNode } from "react";
import { ExternalLink } from "@/components/external-link";
import { commonMessages } from "@/constants/messages/common";
import { SOCIAL_PROFILES, type SocialId } from "@/constants/site";
import { cn } from "@/lib/utils";

const ICON_CLASS = "size-[18px]";

/* Pointed at, each circle turns light, so the network's own colour can be
   read. On the green footer those colours are too dark. */
const HOVER_CLASSES: Record<SocialId, string> = {
  facebook: "hover:text-facebook",
  instagram: "hover:text-instagram",
  youtube: "hover:text-youtube",
};

const ICONS: Record<SocialId, ReactNode> = {
  facebook: (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={ICON_CLASS}
    >
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073Z" />
    </svg>
  ),
  instagram: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className={ICON_CLASS}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  ),
  youtube: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className={ICON_CLASS}
    >
      <rect x="2.5" y="5" width="19" height="14" rx="4" />
      <path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none" />
    </svg>
  ),
};

export function SocialLinks() {
  return (
    <ul className="mt-5 flex items-center gap-3">
      {SOCIAL_PROFILES.map((profile) => (
        <li key={profile.id}>
          <ExternalLink
            href={profile.href}
            aria-label={commonMessages.socialProfile(profile.label)}
            className={cn(
              "grid size-10 place-items-center rounded-full border border-primary-foreground/30 text-gold-light transition-colors duration-300 hover:border-card hover:bg-card",
              HOVER_CLASSES[profile.id],
            )}
          >
            {ICONS[profile.id]}
          </ExternalLink>
        </li>
      ))}
    </ul>
  );
}
