import { Camera, Play } from "lucide-react";
import { IconBubble } from "@/components/icon-bubble";
import { ImageLabel } from "@/components/image-label";
import type { MediaKind } from "@/constants/gallery";
import { commonMessages } from "@/constants/messages/common";
import { cn } from "@/lib/utils";

const ICONS = { photo: Camera, video: Play };

type MediaPlaceholderProps = {
  kind: MediaKind;
  title: string;
  note?: string;
  /** Marks the card "Photo" or "Video", for a grid that mixes both. */
  showKind?: boolean;
};

/** A card that keeps the place of a photo or video still to come. */
export function MediaPlaceholder({
  kind,
  title,
  note,
  showKind = false,
}: MediaPlaceholderProps) {
  const text = commonMessages.media[kind];

  return (
    <article className="group flex flex-col border border-border bg-card shadow-card">
      <div
        className={cn(
          "relative flex flex-col items-center justify-center gap-3 border-b border-border bg-surface px-6 text-center",
          showKind ? "aspect-[4/3]" : "aspect-video",
        )}
      >
        {showKind ? <ImageLabel>{text.label}</ImageLabel> : null}
        <IconBubble
          icon={ICONS[kind]}
          variant="interactive"
          className="size-14"
        />
        <span className="text-[15px] font-bold text-muted-foreground">
          {text.comingSoonLabel}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-5">
        <h3 className="font-serif text-[1.4rem] leading-[1.2] tracking-[-0.03em]">
          {title}
        </h3>
        {note ? (
          <p className="text-[17px] leading-7 text-muted-foreground">{note}</p>
        ) : null}
      </div>
    </article>
  );
}
