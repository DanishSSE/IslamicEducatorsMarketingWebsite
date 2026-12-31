import { SectionHeading } from "@/components/section-heading";
import { StrengthsGrid } from "@/components/strengths-grid";
import { homeMessages } from "@/constants/messages/home";

export function DifferencesSection() {
  const { differences } = homeMessages;

  return (
    <section className="border-y border-border bg-surface">
      <div className="site-wrap section-shell">
        <SectionHeading {...differences} />
        <StrengthsGrid
          ids={[
            "tarbiyat",
            "attributes",
            "worksheets",
            "drills",
            "hifz",
            "attention",
          ]}
          className="sm:grid-cols-2 lg:grid-cols-3"
        />
      </div>
    </section>
  );
}
