import { ClosingCta } from "@/components/closing-cta";
import { CourseGrid } from "@/components/online/course-grid";
import { OverseasSection } from "@/components/online/overseas-section";
import { PageHero } from "@/components/page-hero";
import { onlineMessages } from "@/constants/messages/online";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(onlineMessages.meta);

export default function OnlinePage() {
  return (
    <>
      <PageHero {...onlineMessages.hero} />
      <CourseGrid />
      <OverseasSection />
      <ClosingCta />
    </>
  );
}
