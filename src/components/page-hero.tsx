import { EmphasisTitle, type Heading } from "@/components/emphasis-title";

type PageHeroProps = { heading: Heading; description: string };

/** The green band at the top of every page but Home. */
export function PageHero({ heading, description }: PageHeroProps) {
  return (
    <section className="home-hero-pattern on-dark text-primary-foreground">
      {/* Min heights are one third of the Home hero (640 / 680 / 720px). */}
      <div className="site-wrap flex min-h-[213px] flex-col justify-center py-8 sm:min-h-[227px] lg:min-h-[240px]">
        <h1 className="reveal max-w-4xl font-serif text-[clamp(2rem,3.8vw,3rem)] leading-[1.08] tracking-[-0.045em]">
          <EmphasisTitle
            heading={heading}
            emphasisClassName="text-gold-light"
          />
        </h1>
        <p className="reveal reveal-delay-1 mt-3 max-w-5xl text-[17px] leading-7 text-primary-foreground/85">
          {description}
        </p>
      </div>
    </section>
  );
}
