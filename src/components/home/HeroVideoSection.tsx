import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowRight, Compass, Factory } from "lucide-react";

export function HeroVideoSection() {
  return (
    <section className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#0B1F3A] text-white">
      {/* Full-format, edge-to-edge unblurred MP4 studio fabric video with WebP poster */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/images/hero-textile-macro.webp"
        className="absolute inset-0 h-full w-full object-cover object-center"
      >
        <source src="/videos/hero-fabrics.mp4" type="video/mp4" />
      </video>

      {/* Light edge vignette only at bottom for contrast — zero blur */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B1F3A]/25 via-transparent to-[#0B1F3A]/75"
        aria-hidden="true"
      />

      {/* TOP CORNERS ROW */}
      <div className="relative z-10 flex w-full items-start justify-between gap-4 px-5 pt-24 sm:px-8 sm:pt-26 lg:px-10">
        {/* Top-Left Corner: Heritage Card */}
        <div className="max-w-[240px] rounded-2xl border border-white/20 bg-[#0B1F3A]/75 p-4">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-white/90">
            <Compass className="h-3.5 w-3.5 text-[#94C947]" />
            <span>Heritage</span>
          </div>
          <div className="mt-1.5 font-heading text-lg font-extrabold tracking-tight text-white">
            SINCE 2000
          </div>
          <p className="mt-1 text-xs leading-relaxed text-slate-200">
            25+ years of grey fabric manufacturing excellence in Bhiwandi &amp;
            Mumbai.
          </p>
        </div>

        {/* Top-Right Corner: Bhiwandi Output Card */}
        <div className="hidden max-w-[260px] rounded-2xl border border-white/20 bg-[#0B1F3A]/75 p-4 text-right sm:block">
          <div className="inline-flex items-center justify-end gap-1.5 text-[11px] font-medium text-white/90">
            <span>Bhiwandi Scale</span>
            <Factory className="h-3.5 w-3.5 text-[#94C947]" />
          </div>
          <div className="mt-1.5 font-heading text-lg font-extrabold tracking-tight text-white">
            124 MACHINES
          </div>
          <p className="mt-1 text-xs leading-relaxed text-slate-200">
            3.5–4L m grey shirting &amp; 50–60T grey knits every month.
          </p>
        </div>
      </div>

      {/* BOTTOM CORNERS ROW */}
      <div className="relative z-10 flex w-full flex-col gap-6 px-5 pb-8 sm:px-8 sm:pb-10 lg:flex-row lg:items-end lg:justify-between lg:px-10">
        {/* Bottom-Left Corner: Headline & Subcopy */}
        <div className="max-w-xl">
          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.06]">
            Precision Grey Shirting &amp; Knitted Fabrics at Scale.
          </h1>
          <p className="mt-3.5 max-w-lg text-sm leading-relaxed text-slate-100/95 sm:text-base">
            Exclusively manufacturing and supplying grey (unfinished) woven
            shirting &amp; circular knitted fabrics across 124 machines in
            Bhiwandi.
          </p>
        </div>

        {/* Bottom-Center Subtle Scroll Cue */}
        <a
          href="#who-we-are"
          aria-label="Scroll to Who We Are"
          className="hidden xl:inline-flex items-center gap-1.5 self-end rounded-full border border-white/25 bg-[#0B1F3A]/75 px-3.5 py-2 text-[11px] font-medium text-white/90 transition-colors hover:border-[#94C947]/60 hover:text-[#94C947]"
        >
          <span>Scroll</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#94C947]" />
        </a>

        {/* Bottom-Right Corner: Fabric Spotlight Card */}
        <div className="w-full max-w-sm rounded-2xl border border-white/20 bg-[#0B1F3A]/80 p-4 sm:p-5">
          <div className="flex items-center gap-3.5">
            <div className="relative h-18 w-22 shrink-0 overflow-hidden rounded-xl border border-white/20">
              <Image
                src="/images/grey-shirting-rolls.webp"
                alt="Grey unfinished woven shirting and circular knitted fabric rolls"
                fill
                sizes="96px"
                className="object-cover"
              />
            </div>
            <div>
              <div className="font-heading text-sm font-bold uppercase tracking-wide text-white">
                Grey (Unfinished) Fabrics
              </div>
              <p className="mt-1 text-xs leading-snug text-slate-200">
                500 kg Shirting MOQ • 1 Tonne Knits MOQ. Unfinished mill supply.
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <Link
              href="/fabrics"
              className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
            >
              Explore Fabrics
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-1 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-[#0B1F3A] transition-colors hover:bg-[#94C947] hover:text-[#0B1F3A]"
            >
              <span>Get Bulk Quote</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
