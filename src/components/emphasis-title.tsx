import { cn } from "@/lib/utils";

/** A heading whose last words can be set in italics. */
export type Heading = { lead: string; emphasis?: string };

type EmphasisTitleProps = { heading: Heading; emphasisClassName?: string };

export function EmphasisTitle({
  heading,
  emphasisClassName,
}: EmphasisTitleProps) {
  if (!heading.emphasis) return heading.lead;

  return (
    <>
      {heading.lead}{" "}
      <em className={cn("italic", emphasisClassName)}>{heading.emphasis}</em>
    </>
  );
}
