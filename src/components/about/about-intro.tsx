import Link from "next/link";
import { Illustration } from "@/components/illustration";
import { SectionHeading } from "@/components/section-heading";
import { IMAGES } from "@/constants/images";
import { aboutMessages } from "@/constants/messages/about";
import { commonMessages } from "@/constants/messages/common";
import { ROUTES } from "@/constants/routes";

export function AboutIntro() {
  const { intro } = aboutMessages;
  const { campus, online, place, since } = commonMessages;

  return (
    <section className="site-wrap section-shell grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
      <div className="relative pb-7">
        <Illustration
          image={IMAGES.books}
          sizes="(min-width: 1024px) 50vw, 90vw"
          className="aspect-[4/3] border border-border shadow-card"
        />
        <div className="absolute bottom-0 left-5 bg-primary px-5 py-4 text-primary-foreground shadow-lift sm:left-8">
          <p className="font-serif text-2xl leading-none">{since.label}</p>
          <p className="mt-1.5 text-[14px] font-bold text-gold-light">
            {place.label}
          </p>
        </div>
      </div>

      <div>
        <SectionHeading eyebrow={intro.eyebrow} heading={intro.heading} />
        <div className="mt-6 flex flex-col gap-4 text-[17px] leading-8 text-muted-foreground">
          {intro.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p>
            {intro.twoWays}{" "}
            <Link href={ROUTES.campus} className="text-link">
              {campus.label}
            </Link>{" "}
            {intro.and}{" "}
            <Link href={ROUTES.online} className="text-link">
              {online.label}
            </Link>
            {intro.end}
          </p>
        </div>
      </div>
    </section>
  );
}
