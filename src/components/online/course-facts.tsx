import {
  ArrowLeft,
  CheckCircle2,
  Laptop,
  Users,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { ActionLink } from "@/components/action-link";
import { Illustration } from "@/components/illustration";
import type { Course } from "@/constants/courses";
import { onlineMessages } from "@/constants/messages/online";
import { ANCHORS, ROUTES } from "@/constants/routes";

const { course: text } = onlineMessages;

type FactListProps = {
  icon: LucideIcon;
  eyebrow: string;
  title: string;
  items: readonly string[];
};

function FactList({ icon: Icon, eyebrow, title, items }: FactListProps) {
  return (
    <article className="border border-border bg-card p-6 shadow-card sm:p-8">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="mt-3 font-serif text-2xl leading-tight tracking-[-0.035em]">
        {title}
      </h2>
      <ul className="mt-5 flex flex-col gap-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-[17px] leading-7">
            <Icon
              aria-hidden="true"
              className="mt-1.5 size-4 shrink-0 text-accent-ink"
            />
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}

function FeesAndRequirement({ requirement }: Pick<Course, "requirement">) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="border border-border bg-card px-6 py-5 shadow-card">
        <span className="eyebrow">{text.fees.eyebrow}</span>
        <p className="mt-3 font-serif text-2xl leading-none tracking-[-0.03em]">
          {text.fees.title}
        </p>
      </div>
      {requirement ? (
        <div className="flex items-center gap-3 border border-border bg-surface px-6 py-5">
          <Laptop
            aria-hidden="true"
            className="size-5 shrink-0 text-accent-ink"
          />
          <p className="text-[17px] leading-6 font-bold">{requirement}</p>
        </div>
      ) : null}
    </div>
  );
}

export function CourseFacts({ course }: { course: Course }) {
  return (
    <section className="site-wrap section-shell grid items-start gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
      <div className="flex flex-col items-start gap-5">
        <Illustration
          image={course.image}
          preload
          sizes="(min-width: 1024px) 46vw, 90vw"
          className="aspect-[4/3] w-full border border-border shadow-card"
        />
        <Link
          href={ROUTES.online}
          className="group inline-flex items-center gap-2 text-[15px] font-bold text-primary transition-opacity duration-200 hover:opacity-75"
        >
          <ArrowLeft
            aria-hidden="true"
            className="size-4 transition-transform duration-200 group-hover:-translate-x-0.5"
          />
          {text.backAction}
        </Link>
      </div>
      <div className="flex flex-col items-stretch gap-5">
        <FactList icon={Users} {...text.audience} items={course.who} />
        <FactList
          icon={CheckCircle2}
          {...text.outcomes}
          items={course.outcomes}
        />
        <FeesAndRequirement requirement={course.requirement} />
        <ActionLink href={`#${ANCHORS.trialClass}`} className="self-start">
          {text.trialAction}
        </ActionLink>
      </div>
    </section>
  );
}
