import { MediaPlaceholder } from "@/components/media-placeholder";
import { SectionHeading } from "@/components/section-heading";
import { homeMessages } from "@/constants/messages/home";

/** Places for the parents' videos the school will send. */
const VIDEO_PLACES = [1, 2, 3];

export function ParentVideos() {
  const { eyebrow, heading, description, itemTitle } =
    homeMessages.parentVideos;

  return (
    <section className="site-wrap section-shell">
      <SectionHeading
        eyebrow={eyebrow}
        heading={heading}
        description={description}
      />
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {VIDEO_PLACES.map((place) => (
          <MediaPlaceholder key={place} kind="video" title={itemTitle} />
        ))}
      </div>
    </section>
  );
}
