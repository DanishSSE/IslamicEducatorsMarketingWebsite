import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { ActionLink } from "@/components/action-link";
import { ExternalLink } from "@/components/external-link";
import { IconBubble } from "@/components/icon-bubble";
import { MapComingSoon } from "@/components/map-coming-soon";
import { SectionHeading } from "@/components/section-heading";
import { commonMessages } from "@/constants/messages/common";
import { contactMessages } from "@/constants/messages/contact";
import { SITE, SOCIAL_PROFILES, WHATSAPP_NUMBERS } from "@/constants/site";

const CARD_CLASS = "border border-border bg-card p-6 shadow-card";

function WhatsAppCard() {
  const { whatsapp } = contactMessages;

  return (
    <div className={`${CARD_CLASS} sm:p-8`}>
      <SectionHeading
        eyebrow={whatsapp.eyebrow}
        heading={whatsapp.heading}
        size="compact"
      />
      <p className="mt-3 text-[17px] leading-8 text-muted-foreground">
        {whatsapp.description}
      </p>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        {WHATSAPP_NUMBERS.map(({ number, href }) => (
          <ActionLink key={number} href={href} external>
            {commonMessages.whatsappNumber(number)}
          </ActionLink>
        ))}
      </div>
    </div>
  );
}

function EmailCard() {
  return (
    <article className={CARD_CLASS}>
      <span className="eyebrow">{contactMessages.email.eyebrow}</span>
      <IconBubble icon={Mail} className="mt-5" />
      <a
        href={SITE.emailHref}
        className="mt-4 block font-serif text-[1.2rem] leading-[1.4] tracking-[-0.02em] break-words underline decoration-gold decoration-1 underline-offset-4 transition-opacity duration-200 hover:opacity-70"
      >
        {SITE.email}
      </a>
    </article>
  );
}

function AddressCard() {
  return (
    <article className={CARD_CLASS}>
      <span className="eyebrow">{contactMessages.address.eyebrow}</span>
      <IconBubble icon={MapPin} className="mt-5" />
      <address className="mt-4 text-[17px] leading-7 not-italic">
        {SITE.address}
      </address>
    </article>
  );
}

function FollowCard() {
  return (
    <div className={`${CARD_CLASS} sm:p-8`}>
      <span className="eyebrow">{contactMessages.follow.eyebrow}</span>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {SOCIAL_PROFILES.map((profile) => (
          <ExternalLink
            key={profile.id}
            href={profile.href}
            className="group flex items-center justify-between gap-3 border border-border bg-background p-3.5"
          >
            <span className="flex min-w-0 flex-col gap-1">
              <span className="font-bold text-primary">{profile.label}</span>
              <span className="text-[14px] leading-5 break-all text-muted-foreground">
                {profile.display}
              </span>
            </span>
            <IconBubble
              icon={ArrowUpRight}
              variant="interactive"
              className="size-10"
            />
          </ExternalLink>
        ))}
      </div>
    </div>
  );
}

function VisitCard() {
  return (
    <div className="border border-border bg-surface p-6">
      <span className="eyebrow">{contactMessages.visit.eyebrow}</span>
      <p className="mt-3 font-serif text-2xl leading-tight tracking-[-0.03em]">
        {commonMessages.campus.label}
      </p>
      <p className="mt-2 text-[17px] leading-7 text-muted-foreground">
        {SITE.address}
      </p>
    </div>
  );
}

export function ContactSection() {
  return (
    <section className="site-wrap section-shell grid items-start gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
      <div className="flex flex-col gap-5">
        <WhatsAppCard />
        <div className="grid gap-5 sm:grid-cols-2">
          <EmailCard />
          <AddressCard />
        </div>
        <FollowCard />
      </div>
      <div className="flex flex-col gap-5">
        <MapComingSoon />
        <VisitCard />
      </div>
    </section>
  );
}
