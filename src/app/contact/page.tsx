import { ContactSection } from "@/components/contact/contact-section";
import { PageHero } from "@/components/page-hero";
import { contactMessages } from "@/constants/messages/contact";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(contactMessages.meta);

export default function ContactPage() {
  return (
    <>
      <PageHero {...contactMessages.hero} />
      <ContactSection />
    </>
  );
}
