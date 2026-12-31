import { AdmissionProcess } from "@/components/campus/admission-process";
import { ClassesSection } from "@/components/campus/classes-section";
import { KeyMessages } from "@/components/campus/key-messages";
import { LocationSection } from "@/components/campus/location-section";
import { NewOnCampus } from "@/components/campus/new-on-campus";
import { ClosingCta } from "@/components/closing-cta";
import { PageHero } from "@/components/page-hero";
import { campusMessages } from "@/constants/messages/campus";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(campusMessages.meta);

export default function CampusPage() {
  return (
    <>
      <PageHero {...campusMessages.hero} />
      <ClassesSection />
      <NewOnCampus />
      <KeyMessages />
      <AdmissionProcess />
      <LocationSection />
      <ClosingCta />
    </>
  );
}
