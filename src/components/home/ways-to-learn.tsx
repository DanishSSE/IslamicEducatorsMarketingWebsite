import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { IconBubble } from "@/components/icon-bubble";
import { Illustration } from "@/components/illustration";
import { ImageLabel } from "@/components/image-label";
import { SectionHeading } from "@/components/section-heading";
import { IMAGES } from "@/constants/images";
import { commonMessages } from "@/constants/messages/common";
import { homeMessages } from "@/constants/messages/home";
import { ROUTES } from "@/constants/routes";

const { waysToLearn } = homeMessages;

const WAYS = [
  {
    href: ROUTES.campus,
    label: commonMessages.campus.label,
    image: IMAGES.books,
    text: waysToLearn.campus,
  },
  {
    href: ROUTES.online,
    label: commonMessages.online.label,
    image: IMAGES.computers,
    text: waysToLearn.online,
  },
];

function WayCard({ href, label, image, text }: (typeof WAYS)[number]) {
  return (
    <Link
      href={href}
      className="group flex flex-col border border-border bg-card shadow-card"
    >
      <Illustration
        image={image}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="h-56 sm:h-64"
      >
        <ImageLabel>{label}</ImageLabel>
      </Illustration>
      <div className="flex flex-1 flex-col gap-4 p-6 sm:p-8">
        <div className="flex items-start justify-between gap-6">
          <h3 className="font-serif text-[1.75rem] leading-[1.12] tracking-[-0.035em]">
            {text.title}
          </h3>
          <IconBubble
            icon={ArrowRight}
            variant="interactive"
            className="mt-1 size-12"
          />
        </div>
        <p className="text-[17px] leading-7 text-muted-foreground">
          {text.description}
        </p>
        <span className="mt-auto pt-3 text-[15px] font-bold text-accent-ink">
          {text.action}
        </span>
      </div>
    </Link>
  );
}

export function WaysToLearn() {
  return (
    <section className="site-wrap section-shell">
      <SectionHeading
        eyebrow={waysToLearn.eyebrow}
        heading={waysToLearn.heading}
      />
      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        {WAYS.map((way) => (
          <WayCard key={way.href} {...way} />
        ))}
      </div>
    </section>
  );
}
