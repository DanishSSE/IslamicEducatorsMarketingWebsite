import type { Heading } from "@/components/emphasis-title";
import { MediaPlaceholder } from "@/components/media-placeholder";
import { SectionHeading } from "@/components/section-heading";
import type { GalleryItem } from "@/constants/gallery";
import { cn } from "@/lib/utils";

type GallerySectionProps = {
  text: { eyebrow: string; heading: Heading; description: string };
  items: readonly GalleryItem[];
  /** The columns per screen size. */
  gridClassName: string;
};

export function GallerySection({
  text,
  items,
  gridClassName,
}: GallerySectionProps) {
  return (
    <div className="site-wrap section-shell">
      <SectionHeading {...text} />
      <div className={cn("mt-10 grid gap-5", gridClassName)}>
        {items.map((item) => (
          <MediaPlaceholder key={item.title} {...item} showKind />
        ))}
      </div>
    </div>
  );
}
