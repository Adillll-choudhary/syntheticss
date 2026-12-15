import React from "react";
import { HeroVideoSection } from "@/components/home/HeroVideoSection";
import { CapacityMarquee } from "@/components/home/CapacityMarquee";
import { WhoWeAreSection } from "@/components/home/WhoWeAreSection";
import { WhatWeOfferSection } from "@/components/home/WhatWeOfferSection";
import { BenefitsBentoSection } from "@/components/home/BenefitsBentoSection";
import { VerticalProcessAndFaq } from "@/components/home/VerticalProcessAndFaq";
import { PostHeroThreadWrapper } from "@/components/ScrollThread";

export default function HomePage() {
  return (
    <>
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
