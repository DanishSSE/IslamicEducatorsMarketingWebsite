import { ClipboardList } from "lucide-react";
import { ComingSoonBox } from "@/components/coming-soon-box";
import { SectionHeading } from "@/components/section-heading";
import { campusMessages } from "@/constants/messages/campus";

export function AdmissionProcess() {
  const { admission } = campusMessages;

  return (
    <section className="border-y border-border bg-surface">
      <div className="site-wrap-narrow section-shell">
        <SectionHeading
          align="center"
          eyebrow={admission.eyebrow}
          heading={admission.heading}
        />
        <ComingSoonBox
          icon={ClipboardList}
          title={admission.title}
          note={admission.note}
          className="mt-8 min-h-60 sm:p-12"
        />
      </div>
    </section>
  );
}
