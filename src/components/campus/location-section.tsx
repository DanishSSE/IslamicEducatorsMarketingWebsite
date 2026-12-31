import { MapPin } from "lucide-react";
import { MapComingSoon } from "@/components/map-coming-soon";
import { SectionHeading } from "@/components/section-heading";
import { campusMessages } from "@/constants/messages/campus";
import { SITE } from "@/constants/site";

export function LocationSection() {
  return (
    <section className="site-wrap section-shell grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-14">
      <div>
        <SectionHeading {...campusMessages.location} />
        <address className="mt-6 flex items-start gap-3 text-[17px] leading-8 text-muted-foreground not-italic">
          <MapPin
            aria-hidden="true"
            className="mt-2 size-4 shrink-0 text-accent-ink"
          />
          {SITE.address}
        </address>
      </div>
      <MapComingSoon />
    </section>
  );
}
