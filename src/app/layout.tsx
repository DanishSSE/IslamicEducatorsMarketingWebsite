import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/footer/site-footer";
import { SiteHeader } from "@/components/header/site-header";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { commonMessages } from "@/constants/messages/common";
import { ANCHORS } from "@/constants/routes";
import { SITE } from "@/constants/site";
import { HOME_TITLE } from "@/lib/page-metadata";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: HOME_TITLE, template: `%s | ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#f5f3ed",
};

/** Pages are rebuilt once a day, so the footer's year stays right. */
export const revalidate = 86400;

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a
          href={`#${ANCHORS.mainContent}`}
          className="on-dark sr-only font-bold focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-primary focus:px-4 focus:py-3 focus:text-primary-foreground"
        >
          {commonMessages.skipToContent.label}
        </a>
        <SiteHeader />
        <main id={ANCHORS.mainContent} className="overflow-hidden">
          {children}
        </main>
        <SiteFooter />
        <WhatsAppButton />
      </body>
    </html>
  );
}
