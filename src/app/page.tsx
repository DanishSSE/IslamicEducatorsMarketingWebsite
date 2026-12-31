import { ClosingCta } from "@/components/closing-cta";
import { DifferencesSection } from "@/components/home/differences-section";
import { HomeHero } from "@/components/home/home-hero";
import { ParentVideos } from "@/components/home/parent-videos";
import { WaysToLearn } from "@/components/home/ways-to-learn";
import { TrustStrip } from "@/components/trust-strip";
import { homeMetadata } from "@/lib/page-metadata";

export const metadata = homeMetadata;

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <WaysToLearn />
      <DifferencesSection />
      <ParentVideos />
      <TrustStrip />
      <ClosingCta />
    </>
  );
}
