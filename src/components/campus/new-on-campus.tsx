import { CalendarDays, Camera } from "lucide-react";
import { ComingSoonBox } from "@/components/coming-soon-box";
import { SectionHeading } from "@/components/section-heading";
import { campusMessages } from "@/constants/messages/campus";

export function NewOnCampus() {
  const { newCourses } = campusMessages;

  return (
    <section className="border-y border-border bg-surface">
      <div className="site-wrap section-shell grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        {/* No stand-in picture: a visitor would take it for our own lab. */}
        <ComingSoonBox
          icon={Camera}
          {...newCourses.photo}
          className="aspect-[4/3] w-full"
        />
        <div>
          <SectionHeading
            eyebrow={newCourses.eyebrow}
            heading={newCourses.heading}
          />
          <p className="mt-5 max-w-xl text-[17px] leading-8 text-muted-foreground">
            {newCourses.description}
          </p>
          <div className="mt-7 inline-flex items-center gap-3 border border-border bg-card px-4 py-3 text-[15px] font-bold text-primary">
            <CalendarDays
              aria-hidden="true"
              className="size-4 text-accent-ink"
            />
            {newCourses.sessionLabel}
          </div>
        </div>
      </div>
    </section>
  );
}
