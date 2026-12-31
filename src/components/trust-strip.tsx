import { commonMessages } from "@/constants/messages/common";

export function TrustStrip() {
  const { campus, online, since, trust } = commonMessages;

  return (
    <section
      aria-label={trust.sectionName}
      className="border-y border-border bg-surface"
    >
      <div className="site-wrap flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <div className="flex items-center gap-4">
          <span className="font-serif text-3xl leading-none tracking-[-0.03em] text-primary">
            {since.label}
          </span>
          <span className="h-9 w-px bg-border" aria-hidden="true" />
          <span className="max-w-xs text-[14px] leading-6 font-bold text-accent-ink">
            {trust.label}
          </span>
        </div>
        <ul className="flex flex-wrap gap-x-4 text-[15px] leading-6 text-muted-foreground">
          <li>{campus.label}</li>
          <li>{online.label}</li>
        </ul>
      </div>
    </section>
  );
}
