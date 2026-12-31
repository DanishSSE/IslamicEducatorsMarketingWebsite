import {
  BookOpenText,
  GraduationCap,
  HeartHandshake,
  ShieldCheck,
} from "lucide-react";
import { IconBubble } from "@/components/icon-bubble";
import { SectionHeading } from "@/components/section-heading";
import { campusMessages } from "@/constants/messages/campus";

const { eyebrow, heading, items } = campusMessages.keyMessages;

const CARDS = [
  { icon: ShieldCheck, title: items.safety.title },
  { icon: GraduationCap, title: items.academics.title },
  { icon: HeartHandshake, title: items.tarbiyat.title },
  { icon: BookOpenText, title: items.quran.title },
];

export function KeyMessages() {
  return (
    <section className="site-wrap section-shell">
      <SectionHeading eyebrow={eyebrow} heading={heading} />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CARDS.map(({ icon, title }) => (
          <article
            key={title}
            className="flex min-h-40 flex-col justify-between border border-border bg-card p-6 shadow-card"
          >
            <IconBubble icon={icon} />
            <h3 className="mt-6 font-serif text-[1.35rem] leading-[1.2] tracking-[-0.03em]">
              {title}
            </h3>
          </article>
        ))}
      </div>
    </section>
  );
}
