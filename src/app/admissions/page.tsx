import { AdmissionsSection } from "@/components/forms/admissions-section";
import { PageHero } from "@/components/page-hero";
import { formMessages } from "@/constants/messages/forms";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(formMessages.admissions.meta);

export default function AdmissionsPage() {
  return (
    <>
      <PageHero {...formMessages.admissions.hero} />
      <AdmissionsSection />
    </>
  );
}
