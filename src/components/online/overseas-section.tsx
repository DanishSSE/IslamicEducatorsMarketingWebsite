import { CheckCircle2 } from "lucide-react";
import { Illustration } from "@/components/illustration";
import { SectionHeading } from "@/components/section-heading";
import { IMAGES } from "@/constants/images";
import { commonMessages } from "@/constants/messages/common";
import { onlineMessages } from "@/constants/messages/online";
import { SITE } from "@/constants/site";

export function OverseasSection() {
  const { overseas } = onlineMessages;

  return (
    <section className="border-y border-border bg-surface">
      <div className="site-wrap section-shell grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow={overseas.eyebrow}
            heading={overseas.heading}
            description={overseas.description}
          />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {overseas.points.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 border border-border bg-card px-4 py-3.5 text-[17px] leading-6 sm:last:odd:col-span-2"
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-accent-ink"
                />
                {point}
              </li>
            ))}
          </ul>
        </div>
        <Illustration
          image={IMAGES.books}
          sizes="(min-width: 1024px) 42vw, 90vw"
          className="aspect-[4/3] border border-border shadow-card lg:aspect-[4/5]"
        >
          <div className="absolute bottom-0 left-0 bg-primary px-5 py-4 text-primary-foreground">
            <p className="font-serif text-xl leading-none">
              {commonMessages.online.label}
            </p>
            <p className="mt-1.5 text-[14px] font-bold text-gold-light">
              {SITE.name}
            </p>
          </div>
        </Illustration>
      </div>
    </section>
  );
}
