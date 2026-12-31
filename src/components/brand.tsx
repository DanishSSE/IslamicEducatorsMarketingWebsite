import Image from "next/image";
import Link from "next/link";
import { LOGO } from "@/constants/images";
import { navigationMessages } from "@/constants/messages/navigation";
import { ROUTES } from "@/constants/routes";
import { SITE } from "@/constants/site";
import { cn } from "@/lib/utils";

type BrandProps = { variant?: "header" | "footer"; onClick?: () => void };

function HeaderLogo() {
  return (
    <Image
      {...LOGO}
      alt=""
      preload
      sizes="(min-width: 768px) 56px, 46px"
      className="h-[46px] w-auto shrink-0 md:h-[56px]"
    />
  );
}

function FooterLogo() {
  return (
    <span className="inline-flex size-16 shrink-0 items-center justify-center rounded-full bg-white p-2.5">
      <Image
        {...LOGO}
        alt=""
        sizes="44px"
        className="h-full w-full object-contain"
      />
    </span>
  );
}

/** The school's logo, name and line. Leads to Home. */
export function Brand({ variant = "header", onClick }: BrandProps) {
  const isFooter = variant === "footer";
  const [firstWord, ...otherWords] = SITE.name.split(" ");

  return (
    <Link
      href={ROUTES.home}
      onClick={onClick}
      aria-label={navigationMessages.brandName}
      className="inline-flex shrink-0 items-center gap-2 transition-opacity duration-200 hover:opacity-95 md:gap-3"
    >
      {isFooter ? <FooterLogo /> : <HeaderLogo />}
      <span>
        <span
          className={cn(
            "block text-[17px] leading-none font-bold tracking-[-0.03em] whitespace-nowrap md:text-[20px]",
            isFooter ? "text-primary-foreground" : "text-primary",
          )}
        >
          {firstWord}{" "}
          <span className="font-normal">{otherWords.join(" ")}</span>
        </span>
        <span
          className={cn(
            "mt-1 hidden text-[14px] leading-tight whitespace-nowrap sm:block",
            isFooter ? "text-topbar-foreground/85" : "text-muted-foreground",
          )}
        >
          {SITE.tagline}
        </span>
      </span>
    </Link>
  );
}
