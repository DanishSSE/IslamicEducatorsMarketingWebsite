import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ActionLink } from "@/components/action-link";
import { EmphasisTitle } from "@/components/emphasis-title";
import { HeroVideo } from "@/components/home/hero-video";
import { commonMessages } from "@/constants/messages/common";
import { homeMessages } from "@/constants/messages/home";
import { ROUTES } from "@/constants/routes";
import { SITE } from "@/constants/site";

function HeroActions() {
  const { hero } = homeMessages;

  return (
    <div className="reveal reveal-delay-3 mt-8 flex flex-wrap items-center gap-3 sm:gap-5">
      <ActionLink href={ROUTES.admissions} variant="gold">
        {hero.primaryAction}
      </ActionLink>
      <Link
        href={ROUTES.online}
        className="group inline-flex items-center gap-2.5 py-2 text-[15px] font-bold transition-opacity duration-200 hover:opacity-80"
      >
        {hero.secondaryAction}
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
        />
      </Link>
    </div>
  );
}

/** The small lines on the hero's bottom and right edges. */
function HeroEdges() {
  return (
    <>
      <div className="pointer-events-none absolute inset-x-0 bottom-5 hidden justify-between px-[5.5%] text-[14px] text-primary-foreground/70 sm:flex">
        <span>{commonMessages.campus.label}</span>
        <span>{commonMessages.online.label}</span>
      </div>
      <div
        aria-hidden="true"
        className="absolute top-1/2 right-[5.5%] hidden -translate-y-1/2 items-center gap-4 text-[14px] text-primary-foreground/70 [writing-mode:vertical-rl] xl:flex"
      >
        <span>{SITE.tagline}</span>
        <span className="h-16 border-l border-sand" />
      </div>
    </>
  );
}

export function HomeHero() {
  const { hero } = homeMessages;

  return (
    <section className="home-hero-pattern on-dark relative isolate overflow-hidden text-primary-foreground">
      <HeroVideo />
      <div className="site-wrap flex min-h-[640px] flex-col justify-center py-20 sm:min-h-[680px] lg:min-h-[720px]">
        <div className="max-w-[700px]">
          <span className="eyebrow reveal inline-flex items-center gap-2.5">
            <span className="size-1.5 rounded-full bg-sand" aria-hidden="true" />
            {hero.eyebrow}
          </span>
          <h1 className="reveal reveal-delay-1 mt-6 font-serif text-[clamp(3.5rem,8vw,6.2rem)] leading-[0.98] tracking-[-0.06em]">
            <EmphasisTitle
              heading={hero.heading}
              emphasisClassName="text-gold-light"
            />
          </h1>
          <p className="reveal reveal-delay-2 mt-6 max-w-[590px] text-[18px] leading-[1.8] text-primary-foreground/85">
            {SITE.description}
          </p>
          <HeroActions />
          <div className="reveal reveal-delay-3 mt-12 flex items-center gap-3 text-[14px] tracking-[0.02em] text-primary-foreground/75">
            <span className="block h-px w-8 bg-sand" aria-hidden="true" />
            {hero.note}
          </div>
        </div>
      </div>
      <HeroEdges />
    </section>
  );
}
