import { ClosingCta } from "@/components/closing-cta";
import { GallerySection } from "@/components/gallery/gallery-section";
import { PageHero } from "@/components/page-hero";
import { PRIZE_DISTRIBUTION, SCHOOL_EVENTS } from "@/constants/gallery";
import { galleryMessages } from "@/constants/messages/gallery";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(galleryMessages.meta);

export default function GalleryPage() {
  return (
    <>
      <PageHero {...galleryMessages.hero} />
      <section>
        <GallerySection
          text={galleryMessages.events}
          items={SCHOOL_EVENTS}
          gridClassName="sm:grid-cols-2 lg:grid-cols-3"
        />
      </section>
      <section className="border-t border-border bg-surface">
        <GallerySection
          text={galleryMessages.prizes}
          items={PRIZE_DISTRIBUTION}
          gridClassName="sm:grid-cols-2"
        />
      </section>
      <ClosingCta />
    </>
  );
}
