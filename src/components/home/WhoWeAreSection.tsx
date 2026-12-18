import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";

export function WhoWeAreSection() {
  return (
    <section
      id="who-we-are"
      className="scroll-mt-20 bg-[#F7F7F5] py-16 sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E2E6EB] bg-white px-3.5 py-1 text-xs font-medium text-[#0B1F3A]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#7BA83B]" />
            Who we are
          </span>

          <h2 className="mt-6 max-w-5xl font-heading text-2xl font-bold tracking-tight sm:text-4xl lg:text-[2.65rem] lg:leading-[1.18]">
            <span className="text-[#0B1F3A]">
              Radhe Radhe Synthetics Pvt. Ltd. is a B2B grey fabric manufacturer
              founded in 2000 in Bhiwandi &amp; Mumbai.{" "}
            </span>
            <span className="text-[#64748B]">
              We supply exclusively grey (unfinished) woven shirting and
              circular knitted fabrics across 100 looms and 24 knitting machines
              for garment manufacturers and wholesale converters.
            </span>
          </h2>
        </Reveal>

        {/* Bottom row: Link left + Staggered 3-photo strip right (Ranatex-inspired) */}
        <div className="mt-10 flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <Reveal>
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <span className="text-[#64748B]">Three-Generation Legacy</span>
              <Link
                href="/about"
                className="inline-flex items-center gap-1 font-semibold text-[#0B1F3A] underline decoration-[#7BA83B] decoration-2 underline-offset-4 transition-colors hover:text-[#1B6B88]"
              >
                <span>Learn More</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="relative h-24 w-28 overflow-hidden rounded-2xl border border-[#E2E6EB] bg-white shadow-xs sm:h-28 sm:w-32">
                <Image
                  src="/images/grey-shirting-rolls.webp"
                  alt="Grey shirting fabric rolls"
                  fill
                  sizes="140px"
                  className="object-cover"
                />
              </div>
              <div className="relative -mt-4 h-28 w-32 overflow-hidden rounded-2xl border-2 border-white bg-white shadow-md sm:h-32 sm:w-36">
                <Image
                  src="/images/weaving-mill-floor.webp"
                  alt="Bhiwandi Sulzer and Rapier weaving looms"
                  fill
                  sizes="160px"
                  className="object-cover"
                />
              </div>
              <div className="relative h-24 w-28 overflow-hidden rounded-2xl border border-[#E2E6EB] bg-white shadow-xs sm:h-28 sm:w-32">
                <Image
                  src="/images/knitted-fabric-textiles.webp"
                  alt="Circular knitted polyester and cotton fabrics"
                  fill
                  sizes="140px"
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
