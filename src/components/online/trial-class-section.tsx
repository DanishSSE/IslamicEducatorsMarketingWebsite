import { TrialClassForm } from "@/components/forms/trial-class-form";
import { SectionHeading } from "@/components/section-heading";
import { onlineMessages } from "@/constants/messages/online";
import { ANCHORS } from "@/constants/routes";

export function TrialClassSection({ courseTitle }: { courseTitle: string }) {
  const { trial } = onlineMessages;

  return (
    <section
      id={ANCHORS.trialClass}
      className="border-y border-border bg-surface"
    >
      <div className="site-wrap section-shell grid items-start gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow={trial.eyebrow}
            heading={{ lead: trial.headingLead, emphasis: `${courseTitle}.` }}
          />
          <p className="mt-5 max-w-md text-[17px] leading-8 text-muted-foreground">
            {trial.description}
          </p>
        </div>
        <TrialClassForm courseTitle={courseTitle} />
      </div>
    </section>
  );
}
