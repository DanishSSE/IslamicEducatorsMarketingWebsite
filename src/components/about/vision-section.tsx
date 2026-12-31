import { CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { aboutMessages } from "@/constants/messages/about";

export function VisionSection() {
  const { vision } = aboutMessages;

  return (
    <section className="border-y border-border bg-surface">
      <div className="site-wrap section-shell grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
        <SectionHeading eyebrow={vision.eyebrow} heading={vision.heading} />
        <div>
          <p className="font-serif text-[clamp(1.55rem,2.8vw,2.35rem)] leading-[1.4] tracking-[-0.028em]">
            {vision.statement}
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            {vision.pillars.map((pillar) => (
              <li
                key={pillar}
                className="flex items-start gap-2.5 border border-border bg-card px-4 py-3.5 text-[17px] leading-6 font-bold"
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-accent-ink"
                />
                {pillar}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
