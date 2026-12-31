import { SectionHeading } from "@/components/section-heading";
import { StrengthsGrid } from "@/components/strengths-grid";
import { aboutMessages } from "@/constants/messages/about";

export function MethodSection() {
  return (
    <section className="border-t border-border bg-surface">
      <div className="site-wrap section-shell">
        <SectionHeading {...aboutMessages.method} />
        <StrengthsGrid
          ids={["worksheets", "drills", "attention"]}
          className="md:grid-cols-3"
        />
      </div>
    </section>
  );
}
