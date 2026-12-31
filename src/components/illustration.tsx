import Image from "next/image";
import type { ReactNode } from "react";
import type { SiteImage } from "@/constants/images";
import { cn } from "@/lib/utils";

type IllustrationProps = {
  image: SiteImage;
  sizes: string;
  /** Loads at once. Only for a picture at the top of a page. */
  preload?: boolean;
  className?: string;
  /** Shown on top of the picture, such as a label. */
  children?: ReactNode;
};

/** A picture that fills its box, cropped to fit. */
export function Illustration({
  image,
  sizes,
  preload,
  className,
  children,
}: IllustrationProps) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        preload={preload}
        sizes={sizes}
        className="object-cover"
      />
      {children}
    </div>
  );
}
