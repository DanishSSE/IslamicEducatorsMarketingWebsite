import { ActionLink } from "@/components/action-link";
import { commonMessages } from "@/constants/messages/common";
import { ROUTES } from "@/constants/routes";

export function ClosingCta() {
  const { closing } = commonMessages;

  return (
    <section className="cta-pattern on-dark border-y border-primary-foreground/10 text-primary-foreground">
      <div className="site-wrap-narrow flex flex-col items-center py-20 text-center sm:py-24">
        <span className="eyebrow">{closing.eyebrow}</span>
        <h2 className="mt-5 max-w-4xl font-serif text-[clamp(2rem,4.2vw,3.35rem)] leading-[1.15] tracking-[-0.035em]">
          {closing.title}
        </h2>
        <ActionLink href={ROUTES.admissions} variant="gold" className="mt-8">
          {closing.action}
        </ActionLink>
      </div>
    </section>
  );
}
