import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { ExternalLink } from "@/components/external-link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ActionLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "gold";
  className?: string;
  arrow?: boolean;
  external?: boolean;
  onClick?: () => void;
};

/** A link that looks like a button. */
export function ActionLink({
  href,
  children,
  variant,
  className,
  arrow = true,
  external = false,
  onClick,
}: ActionLinkProps) {
  const LinkComponent = external ? ExternalLink : Link;

  return (
    <LinkComponent
      href={href}
      onClick={onClick}
      className={cn(buttonVariants({ variant }), className)}
    >
      {children}
      {arrow ? <ArrowRight aria-hidden="true" /> : null}
    </LinkComponent>
  );
}
