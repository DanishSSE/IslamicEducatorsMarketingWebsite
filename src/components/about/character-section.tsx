import { BadgeCheck, HeartHandshake } from "lucide-react";
import { IconBubble } from "@/components/icon-bubble";
import { SectionHeading } from "@/components/section-heading";
import { aboutMessages } from "@/constants/messages/about";

export function CharacterSection() {
  const { attributes, tarbiyat } = aboutMessages;

  return (
    <section className="site-wrap section-shell grid gap-5 lg:grid-cols-2">
      <article className="cta-pattern on-dark flex flex-col border border-primary/10 p-7 text-primary-foreground shadow-card sm:p-10">
        <IconBubble
          icon={HeartHandshake}
          variant="onDark"
          className="mb-8 size-12"
        />
        <SectionHeading
          eyebrow={tarbiyat.eyebrow}
          heading={tarbiyat.heading}
          size="compact"
        />
        <p className="mt-4 max-w-md text-[17px] leading-8 text-primary-foreground/80">
          {tarbiyat.description}
        </p>
      </article>

      <article className="flex flex-col border border-border bg-card p-7 shadow-card sm:p-10">
        <IconBubble icon={BadgeCheck} className="mb-8 size-12" />
        <SectionHeading
          eyebrow={attributes.eyebrow}
          heading={attributes.heading}
          size="compact"
        />
        <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3">
          {attributes.items.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2.5 border-b border-border pb-3 text-[17px] font-bold text-ink-soft"
            >
              <span
                className="size-1.5 shrink-0 rounded-full bg-gold"
                aria-hidden="true"
              />
              {item}
            </li>
          ))}
        </ul>
      </article>
    </section>
  );
}
