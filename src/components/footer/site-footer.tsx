import { MapPin } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Brand } from "@/components/brand";
import { ExternalLink } from "@/components/external-link";
import { SocialLinks } from "@/components/footer/social-links";
import { commonMessages } from "@/constants/messages/common";
import { navigationMessages } from "@/constants/messages/navigation";
import { COURSE_LINKS, FOOTER_LINKS, type NavLink } from "@/constants/navigation";
import { SITE, WHATSAPP_NUMBERS } from "@/constants/site";

const LINK_CLASS = "transition-colors duration-200 hover:text-gold-light";

function FooterColumn({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div>
      <h2 className="font-bold text-gold-light">{title}</h2>
      <div className="mt-4 text-[17px] leading-7 text-topbar-foreground/85">
        {children}
      </div>
    </div>
  );
}

function FooterNav({
  title,
  links,
}: {
  title: string;
  links: readonly NavLink[];
}) {
  return (
    <FooterColumn title={title}>
      <nav aria-label={title} className="flex flex-col items-start gap-3">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className={LINK_CLASS}>
            {link.label}
          </Link>
        ))}
      </nav>
    </FooterColumn>
  );
}

function FooterContact() {
  return (
    <FooterColumn title={navigationMessages.footer.contactTitle}>
      <address className="flex flex-col items-start gap-3 not-italic">
        <p className="flex gap-2.5">
          <MapPin
            aria-hidden="true"
            className="mt-1.5 size-4 shrink-0 text-gold"
          />
          <span>{SITE.address}</span>
        </p>
        {WHATSAPP_NUMBERS.map(({ number, href }) => (
          <ExternalLink key={number} href={href} className={LINK_CLASS}>
            {commonMessages.whatsappNumber(number)}
          </ExternalLink>
        ))}
        <a href={SITE.emailHref} className={`${LINK_CLASS} break-all`}>
          {SITE.email}
        </a>
      </address>
    </FooterColumn>
  );
}

export function SiteFooter() {
  const { footer } = navigationMessages;

  return (
    <footer className="on-dark bg-primary text-primary-foreground">
      <div className="site-wrap grid grid-cols-1 gap-x-8 gap-y-10 pt-14 pb-12 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_0.75fr_1.25fr] lg:gap-x-[5%] lg:pt-[63px] lg:pb-[55px]">
        <div className="sm:col-span-2 lg:col-span-1">
          <Brand variant="footer" />
          <p className="mt-5 max-w-[300px] text-[17px] leading-7 text-topbar-foreground/85">
            {footer.summary}
          </p>
          <SocialLinks />
        </div>
        <FooterNav title={footer.coursesTitle} links={COURSE_LINKS} />
        <FooterNav title={footer.exploreTitle} links={FOOTER_LINKS} />
        <FooterContact />
      </div>

      <div className="border-t border-primary-foreground/15">
        <div className="site-wrap flex flex-col gap-2 py-5 text-[14px] text-topbar-foreground/85 sm:flex-row sm:items-center sm:justify-between">
          <span>{footer.copyright(new Date().getFullYear())}</span>
          <span>{SITE.tagline}</span>
        </div>
      </div>
    </footer>
  );
}
