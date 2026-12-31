import { EmphasisTitle, type Heading } from "@/components/emphasis-title";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  heading: Heading;
  description?: string;
  align?: "left" | "center";
  /** Compact is for a heading inside a card. */
  size?: "default" | "compact";
  className?: string;
};

const TITLE_SIZES = {
  default:
    "mt-4 text-[clamp(2rem,4vw,3rem)] leading-[1.12] tracking-[-0.045em]",
  compact:
    "mt-3 text-[clamp(1.9rem,3.2vw,2.6rem)] leading-[1.15] tracking-[-0.04em]",
};

export function SectionHeading({
  eyebrow,
  heading,
  description,
  align = "left",
  size = "default",
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div
      className={cn("max-w-3xl", isCentered && "mx-auto text-center", className)}
    >
      <span className="eyebrow">{eyebrow}</span>
      <h2 className={cn("font-serif", TITLE_SIZES[size])}>
        <EmphasisTitle heading={heading} />
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 max-w-2xl text-[18px] leading-8 text-muted-foreground",
            isCentered && "mx-auto",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
