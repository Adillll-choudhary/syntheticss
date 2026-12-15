import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Users } from "lucide-react";
import { Reveal } from "@/components/MotionPrimitives";

export function BenefitsBentoSection() {
  return (
    <section className="bg-[#F7F7F5] px-3 pb-16 sm:px-5 sm:pb-22">
      <div className="mx-auto max-w-[1400px] overflow-hidden rounded-3xl bg-[#0B1F3A] px-5 py-14 text-white sm:px-10 sm:py-18 lg:px-14">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-medium text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-[#94C947]" />
                Why Partner With Us
              </span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                Built on Scale &amp; Trust
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-slate-300">
              Built on over two decades of experience, delivering consistent
              quality and reliable monthly fabric allocations from Bhiwandi.
            </p>
          </div>
        </Reveal>

        {/* Ranatex-inspired 3-Column Dark Bento Grid colored to Logo Navy/Teal/Green */}
        <div className="mt-10 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Left Tall Card: 25+ Heritage + Logo-colored Weave Dot Matrix */}
          <Reveal className="lg:col-span-4">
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

              {/* Geometric Weave Dot Matrix in Logo Olive-Lime & Ocean Teal */}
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

          {/* Center Stacked Cards: Quality First + People & Partnership */}
          <div className="flex flex-col gap-4 lg:col-span-4">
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

          {/* Right Tall Card: Macro Fabric Texture + 124 Machines Scale */}
          <Reveal delay={0.16} className="lg:col-span-4">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-colors duration-300 hover:border-[#94C947]/40">
              <div className="relative h-36 w-full overflow-hidden rounded-xl border border-white/15">
                <Image
                  src="/images/hero-textile-macro.webp"
                  alt="High-density woven textile texture"
                  fill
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
