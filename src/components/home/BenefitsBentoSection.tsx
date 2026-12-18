import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, ShieldCheck, Users } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";
import { CountUpNumber } from "./CountUpNumber";

const DESKTOP_TRUST_PILLARS = [
  {
    index: "01",
    title: "25+ Years of Textile Heritage",
    detail:
      "Founded in 2000 by Mr. Manakchand Rameshwar Agarwal—built on ethical dealings and dependable monthly mill allocations.",
  },
  {
    index: "02",
    title: "Calibrated Grey Precision",
    detail:
      "Every loom and knitting feeder is tuned for uniform weave density, reed-pick consistency, and reliable GSM in unfinished grey state.",
  },
  {
    index: "03",
    title: "Three-Generation Leadership",
    detail:
      "Led by Director Mr. Hitesh Agarwal—uniting family accountability with structured B2B bulk production planning.",
  },
] as const;

export function BenefitsBentoSection() {
  return (
    <section className="bg-[#F7F7F5] px-3 pb-16 sm:px-5 sm:pb-22 lg:pb-28">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-3xl bg-[#0B1F3A] px-5 py-14 text-white sm:px-10 sm:py-18 lg:border lg:border-white/12 lg:px-16 lg:py-28 lg:shadow-2xl">
        {/* Desktop Atmospheric Backdrop: Low-opacity dot-grid + soft spotlight glow */}
        <div
          className="pointer-events-none absolute inset-0 hidden opacity-[0.16] lg:block"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.28) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-12 -left-16 hidden h-[520px] w-[720px] rounded-full bg-[radial-gradient(circle_at_35%_45%,rgba(148,201,71,0.08),rgba(27,107,136,0.14)_45%,transparent_72%)] blur-2xl lg:block"
          aria-hidden="true"
        />

        {/* Shared Header */}
        <Reveal className="relative z-10">
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between lg:border-b lg:border-white/12 lg:pb-8">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-medium text-white lg:px-4 lg:py-1.5 lg:text-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#94C947]" />
                Why Partner With Us
              </span>
              <h2 className="mt-3.5 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Built on Scale &amp; Trust
              </h2>
            </div>

            <div className="flex flex-col items-start gap-4 lg:items-end">
              <p className="max-w-md text-sm leading-relaxed text-slate-300 lg:max-w-lg lg:text-right lg:text-base lg:text-slate-200">
                Over two decades of grey fabric manufacturing in Bhiwandi—focused
                on machine capacity, specification accuracy, and direct mill
                accountability.
              </p>
            </div>
          </div>
        </Reveal>

        {/* DESKTOP (lg+): Focus-Based Architectural Layout */}
        <div className="relative z-10 mt-8 hidden lg:block">
          {/* Primary Focal Band: Capacity Split (7 cols) + Hero Mill Visual (5 cols) */}
          <div className="grid grid-cols-12 items-stretch gap-6">
            {/* Primary Capacity Spotlight Panel */}
            <div className="relative col-span-7 flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-9 backdrop-blur-sm">
              {/* Crisp Lime-Accent Gradient Hairline Along Top Edge */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-[#94C947]/85 via-[#94C947]/35 to-transparent"
                aria-hidden="true"
              />

              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#94C947]">
                    Bhiwandi Manufacturing Capacity
                  </span>
                  <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] font-medium text-slate-200">
                    EST. 2000 • GREY ONLY
                  </span>
                </div>

                {/* Bifurcated Hero Numbers — Primary Visual Anchor */}
                <div className="mt-7 grid grid-cols-2 gap-8 border-y border-white/12 py-8">
                  <div className="pr-3">
                    <div className="font-heading leading-none font-bold tracking-tight text-white tabular-nums lg:text-6xl xl:text-7xl">
                      <CountUpNumber target={100} />
                    </div>
                    <div className="mt-3 font-heading text-xl font-bold text-white">
                      Sulzer &amp; Rapier Looms
                    </div>
                    <div className="mt-1.5 font-mono text-sm font-semibold text-[#94C947]">
                      3.5–4L Metres / Month
                    </div>
                    <p className="mt-2 text-sm text-slate-200">
                      Woven grey shirting (500 kg MOQ)
                    </p>
                    <p className="mt-2 font-mono text-[11px] tracking-wide text-slate-400">
                      Sulzer (PU) · Rapier (SM-93)
                    </p>
                  </div>

                  <div className="border-l border-white/12 pl-8">
                    <div className="font-heading leading-none font-bold tracking-tight text-white tabular-nums lg:text-6xl xl:text-7xl">
                      <CountUpNumber target={24} />
                    </div>
                    <div className="mt-3 font-heading text-xl font-bold text-white">
                      Circular Knitting Machines
                    </div>
                    <div className="mt-1.5 font-mono text-sm font-semibold text-[#94C947]">
                      50–60 Tonnes / Month
                    </div>
                    <p className="mt-2 text-sm text-slate-200">
                      Single &amp; Double Jersey knits (1T MOQ)
                    </p>
                    <p className="mt-2 font-mono text-[11px] tracking-wide text-slate-400">
                      Wellknit · Pai Lung · Bai Yuan · Welltex · Unitex
                    </p>
                  </div>
                </div>
              </div>

              {/* Clean Single-Row Action Bar */}
              <div className="mt-7 flex items-center justify-between gap-4">
                <p className="text-sm text-slate-300">
                  Serving garment exporters, apparel labels &amp; bulk converters
                  across India.
                </p>
                <Link
                  href="/infrastructure"
                  className="group/btn inline-flex shrink-0 items-center gap-2 rounded-full bg-[#7BA83B] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#89BC43] hover:shadow-md"
                >
                  <span>Inspect Machinery</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </Link>
              </div>
            </div>

            {/* Right Full-Bleed Visual Frame */}
            <div className="group relative col-span-5 min-h-[380px] overflow-hidden rounded-2xl border border-white/10 bg-[#061224]">
              <Image
                src="/images/hero-textile-macro.webp"
                alt="High-density grey woven textile machinery at Radhe Radhe Synthetics"
                fill
                unoptimized
                loading="eager"
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061224] via-[#061224]/45 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute top-5 left-5 z-10">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#061224]/70 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-md">
                  <MapPin className="h-3.5 w-3.5 text-[#94C947]" />
                  <span>Bhiwandi, Maharashtra</span>
                </span>
              </div>
              <div className="absolute right-6 bottom-6 left-6 z-10">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#94C947]">
                  Dedicated Mill Floor
                </span>
                <p className="mt-1 font-heading text-xl font-bold text-white">
                  Bhiwandi Weaving &amp; Knitting Campus
                </p>
              </div>
            </div>
          </div>

          {/* Secondary Row: 3 Scannable Architectural Trust Pillars */}
          <div className="mt-6 grid grid-cols-3 divide-x divide-white/12 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025]">
            {DESKTOP_TRUST_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="border-t-2 border-t-transparent px-7 py-7 transition-colors duration-300 hover:border-t-[#84cc16] hover:bg-white/[0.03] xl:px-8 xl:py-8"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-semibold tracking-widest text-[#94C947]">
                    {pillar.index}
                  </span>
                  <span className="h-px flex-1 bg-white/12" aria-hidden="true" />
                </div>
                <h3 className="mt-3.5 font-heading text-xl font-bold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-snug text-slate-300">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* MOBILE / TABLET (< 1024px): Preserved Original 3-Column Stacked Bento */}
        <div className="relative z-10 mt-10 grid grid-cols-1 gap-4 lg:hidden">
          {/* Card 1: 25+ Heritage */}
          <Reveal>
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-colors duration-300 hover:border-[#94C947]/40">
              <div>
                <div className="font-heading text-5xl font-extrabold tracking-tight text-white tabular-nums">
                  25+
                </div>
                <h3 className="mt-3 font-heading text-lg font-bold text-white">
                  Years of Textile Heritage
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Established in 2000 by Mr. Manakchand Rameshwar Agarwal—a
                  long-standing legacy of trust, ethical dealings, and
                  dependable supply.
                </p>
              </div>

              <div
                className="mt-8 grid grid-cols-10 gap-2 opacity-90"
                aria-hidden="true"
              >
                {Array.from({ length: 40 }).map((_, i) => {
                  const row = Math.floor(i / 10);
                  const col = i % 10;
                  const isLime = (row + col) % 3 === 0;
                  const isTeal = (row + col) % 3 === 1;
                  return (
                    <span
                      key={i}
                      className={`h-2 w-2 rounded-xs ${
                        isLime
                          ? "bg-[#94C947]"
                          : isTeal
                            ? "bg-[#1B6B88]"
                            : "bg-white/20"
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Cards 2 & 3 */}
          <div className="flex flex-col gap-4">
            <Reveal delay={0.06} className="flex-1">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-colors duration-300 hover:border-[#94C947]/40">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#7BA83B] text-white">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div className="mt-6">
                  <h3 className="font-heading text-lg font-bold text-white">
                    Quality &amp; Precision First
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    100 Sulzer (PU) &amp; Rapier (SM-93) looms plus 24 circular
                    knitting machines calibrated for consistent GSM and reed-pick
                    accuracy in grey (unfinished) state.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="flex-1">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-colors duration-300 hover:border-[#1B6B88]/55">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1B6B88] text-white">
                  <Users className="h-5 w-5" />
                </div>
                <div className="mt-6">
                  <h3 className="font-heading text-lg font-bold text-white">
                    Three-Generation Partnership
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                    Led by Director Mr. Hitesh Agarwal, uniting family
                    stewardship with modern capacity planning for wholesale
                    buyers and apparel manufacturers.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Card 4 */}
          <Reveal delay={0.16}>
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-colors duration-300 hover:border-[#94C947]/40">
              <div className="relative h-36 w-full overflow-hidden rounded-xl border border-white/15">
                <Image
                  src="/images/hero-textile-macro.webp"
                  alt="High-density woven textile texture"
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>

              <div className="mt-6">
                <div className="font-heading text-4xl font-extrabold tracking-tight text-white tabular-nums">
                  124 Machines
                </div>
                <div className="mt-1 text-sm font-semibold text-[#94C947]">
                  3.5–4L Metres &amp; 50–60 Tonnes / Month
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  Integrated Bhiwandi production serving garment exporters,
                  brands, and fabric converters across India.
                </p>
                <Link
                  href="/infrastructure"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-white transition-colors hover:text-[#94C947]"
                >
                  <span>Inspect Machinery</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
