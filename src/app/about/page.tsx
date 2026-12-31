import { AboutIntro } from "@/components/about/about-intro";
import { CharacterSection } from "@/components/about/character-section";
import { MethodSection } from "@/components/about/method-section";
import { VisionSection } from "@/components/about/vision-section";
import { ClosingCta } from "@/components/closing-cta";
import { PageHero } from "@/components/page-hero";
import { TrustStrip } from "@/components/trust-strip";
import { aboutMessages } from "@/constants/messages/about";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata = pageMetadata(aboutMessages.meta);

export default function AboutPage() {
  return (
    <>
      <PageHero {...aboutMessages.hero} />
      <AboutIntro />
      <VisionSection />
      <CharacterSection />
      <MethodSection />
      <TrustStrip />
      <ClosingCta />
    </>
  );
}
