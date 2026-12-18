import React from "react";
import { HeroVideoSection } from "@/components/home/HeroVideoSection";
import { CapacityMarquee } from "@/components/home/CapacityMarquee";
import { WhoWeAreSection } from "@/components/home/WhoWeAreSection";
import { WhatWeOfferSection } from "@/components/home/WhatWeOfferSection";
import { BenefitsBentoSection } from "@/components/home/BenefitsBentoSection";
import { VerticalProcessAndFaq } from "@/components/home/VerticalProcessAndFaq";
import { PostHeroThreadWrapper } from "@/components/ScrollThread";
import { FaqStructuredData } from "@/components/StructuredData";

export default function HomePage() {
  return (
    <>
      <FaqStructuredData />
      <HeroVideoSection />
      <CapacityMarquee />
      <PostHeroThreadWrapper>
        <WhoWeAreSection />
        <WhatWeOfferSection />
        <BenefitsBentoSection />
        <VerticalProcessAndFaq />
      </PostHeroThreadWrapper>
    </>
  );
}
