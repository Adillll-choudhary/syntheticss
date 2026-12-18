import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";

const OFFER_CARDS = [
  {
    title: "Woven Grey Shirting (Unfinished)",
    meta: "100 Sulzer PU & Rapier SM-93 Looms • MOQ 500 kg",
    summary:
      "3.5–4 Lakh metres monthly in plain, twill, dobby, and fancy grey polyester & cotton shirting.",
    image: "/images/grey-shirting-rolls.webp",
    href: "/fabrics?division=weaving",
  },
  {
    title: "Grey Circular Knitted Fabrics",
    meta: "24 Circular Machines • MOQ 1 Tonne Min",
    summary:
      "50–60 tonnes monthly in Single Jersey, Double Jersey, interlock, and performance grey knits.",
    image: "/images/knitted-fabric-textiles.webp",
    href: "/fabrics?division=knitting",
  },
  {
    title: "Bhiwandi Mill & Custom Grey Bulk",
    meta: "124 Total Machines • Wellknit, Pai Lung, Bai Yuan",
    summary:
      "Exclusively grey (unfinished) fabric allocations with custom specification runs and mill quality checks.",
    image: "/images/circular-knitting-cones.webp",
    href: "/infrastructure",
  },
] as const;

export function WhatWeOfferSection() {
  return (
    <section className="border-t border-[#E2E6EB] bg-[#F7F7F5] py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E2E6EB] bg-white px-3.5 py-1 text-xs font-medium text-[#0B1F3A]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#1B6B88]" />
                What We Offer
              </span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
                Grey (Unfinished) Textile Divisions
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#64748B] lg:hidden">
              We exclusively manufacture grey (unfinished) shirting and circular
              knitted fabrics across 124 looms and knitting machines calibrated
              for consistent GSM and reed-pick accuracy.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-2">
          {OFFER_CARDS.map((card, idx) => (
            <Reveal
              key={card.title}
              delay={idx * 0.06}
              className={idx === 2 ? "lg:hidden" : ""}
            >
              <Link
                href={card.href}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2E6EB] bg-white p-3 transition-all duration-300 hover:-translate-y-1 hover:border-[#1B6B88]/40 hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#EFF2F5]">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 33vw, 50vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between px-2.5 pt-4 pb-2">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-[#0B1F3A]">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#1B6B88]">
                      {card.meta}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                      {card.summary}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0B1F3A] transition-colors group-hover:text-[#7BA83B]">
                    <span>Learn More</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
