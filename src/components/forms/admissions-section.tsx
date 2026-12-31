import { ExternalLink } from "@/components/external-link";
import { AdmissionsForm } from "@/components/forms/admissions-form";
import { SectionHeading } from "@/components/section-heading";
import { formMessages } from "@/constants/messages/forms";
import { WHATSAPP_NUMBERS } from "@/constants/site";

export function AdmissionsSection() {
  const { admissions } = formMessages;

  return (
    <section className="site-wrap-narrow section-shell">
      <SectionHeading
        eyebrow={admissions.eyebrow}
        heading={admissions.heading}
        description={admissions.description}
        className="mb-8"
      />
      <AdmissionsForm />
      <div className="mt-6 flex flex-col gap-2 text-[17px] leading-7 text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <span>{admissions.help}</span>
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {WHATSAPP_NUMBERS.map(({ number, href }) => (
            <ExternalLink key={number} href={href} className="text-link">
              {number}
            </ExternalLink>
          ))}
        </div>
      </div>
    </section>
  );
}
