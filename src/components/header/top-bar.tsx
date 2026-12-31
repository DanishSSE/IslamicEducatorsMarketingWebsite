import { Mail, MessageCircle } from "lucide-react";
import { ExternalLink } from "@/components/external-link";
import { commonMessages } from "@/constants/messages/common";
import { MAIN_WHATSAPP, SITE } from "@/constants/site";

const LINK_CLASS =
  "inline-flex items-center gap-2 transition-opacity duration-200 hover:opacity-80";

export function TopBar() {
  return (
    <div className="on-dark bg-topbar text-topbar-foreground">
      <div className="site-wrap flex flex-wrap items-center gap-x-5 gap-y-1 py-2 text-[14px] leading-5 md:min-h-10 md:flex-nowrap md:gap-6 md:py-1.5">
        <ExternalLink href={MAIN_WHATSAPP.href} className={LINK_CLASS}>
          <MessageCircle aria-hidden="true" className="size-4" />
          {commonMessages.whatsappNumber(MAIN_WHATSAPP.number)}
        </ExternalLink>
        <a href={SITE.emailHref} className={LINK_CLASS}>
          <Mail aria-hidden="true" className="size-4 shrink-0" />
          {SITE.email}
        </a>
        <span className="ml-auto hidden text-gold-light lg:inline">
          {SITE.tagline}
        </span>
      </div>
    </div>
  );
}
