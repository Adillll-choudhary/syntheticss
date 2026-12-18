import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Cog, Factory, MapPin, ShieldCheck } from "lucide-react";
import {
  COMPANY_INFO,
  INFRASTRUCTURE_DIVISIONS,
  QUALITY_PILLARS,
  SITE_URL,
} from "@/lib/companyData";
import { PageHeader } from "@/components/PageHeader";
import { ParallaxImageBox, Reveal } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Bhiwandi Weaving & Knitting Mill Setup",
  description:
    "100 Sulzer PU & Rapier SM-93 weaving looms plus 24 Wellknit, Pai Lung, Bai Yuan, Welltex & Unitex circular knitting machines in Bhiwandi.",
  alternates: { canonical: "/infrastructure" },
  openGraph: {
    title: "Bhiwandi Weaving & Knitting Mill Setup | Radhe Radhe Synthetics",
    description:
      "100 Sulzer PU & Rapier SM-93 looms and 24 circular knitting machines producing grey fabrics at bulk scale.",
    url: `${SITE_URL}/infrastructure`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bhiwandi Weaving & Knitting Mill Setup | Radhe Radhe Synthetics",
    description:
      "100 Sulzer PU & Rapier SM-93 looms and 24 circular knitting machines producing grey fabrics at bulk scale.",
  },
};

export default function InfrastructurePage() {
  return (
    <>
      <PageHeader
        pillLabel="Bhiwandi Manufacturing Campus"
        title="Built for Volume, Consistency & On-Time Delivery."
        description="A unified Bhiwandi manufacturing floor combining 100 European projectile/rapier weaving looms with 24 multi-gauge circular knitting machines."
        currentPage="Infrastructure"
        path="/infrastructure"
      />

      {/* Visual Mill Overview */}
      <section className="border-b border-[#E2E6EB] bg-[#F7F7F5] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-[#E2E6EB] bg-[#0B1F3A]">
                <ParallaxImageBox className="aspect-[16/10] w-full" offset={24}>
                  <Image
                    src="/images/weaving-mill-floor.webp"
                    alt="Symmetrical rows of weaving looms at Radhe Radhe Synthetics Bhiwandi mill"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-center"
                  />
                </ParallaxImageBox>
                <div className="border-t border-white/10 px-6 py-4 text-white">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#94C947]">
                    Weaving Floor • 100 Looms
                  </div>
                  <div className="mt-0.5 text-sm text-slate-300">
                    Sulzer (PU Looms) &amp; Rapier (SM-93) running continuous
                    grey shirting shifts.
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-5">
              <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2E6EB] bg-white">
                <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#E2E6EB]">
                  <Image
                    src="/images/circular-knitting-cones.webp"
                    alt="Yarn cones and circular knitting precision needles"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#1B6B88]">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>Plant Address</span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                      {COMPANY_INFO.manufacturingUnit.address}
                    </p>
                  </div>
                  <div className="mt-5">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7BA83B] hover:underline"
                    >
                      <span>Schedule a Mill Visit</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 2-Column Machinery Breakdown */}
      <section className="bg-[#0B1F3A] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {INFRASTRUCTURE_DIVISIONS.map((division, idx) => (
              <Reveal key={division.title} delay={idx * 0.08}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-white/12 bg-white/[0.04] p-7 sm:p-9">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#94C947]" />
                        {idx === 0 ? "Division 01" : "Division 02"}
                      </span>
                      {idx === 0 ? (
                        <Factory className="h-5 w-5 text-[#1B6B88]" />
                      ) : (
                        <Cog className="h-5 w-5 text-[#94C947]" />
                      )}
                    </div>
                    <h2 className="mt-4 font-heading text-2xl font-bold text-white">
                      {division.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      {division.description}
                    </p>

                    <div className="mt-6">
                      <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
                        Installed Machinery Lineup
                      </span>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {division.machines.map((machine) => (
                          <span
                            key={machine}
                            className="rounded-md border border-white/15 bg-white/8 px-3 py-1.5 font-mono text-xs font-medium text-white"
                          >
                            {machine}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 grid grid-cols-3 gap-3 border-t border-white/12 pt-5">
                    {division.metrics.map((metric) => (
                      <div key={metric.label}>
                        <div className="font-mono text-sm font-semibold text-white sm:text-base tabular-nums">
                          {metric.value}
                        </div>
                        <div className="mt-0.5 text-[11px] text-slate-400">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Assurance Protocol */}
      <section id="quality" className="bg-[#F7F7F5] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E2E6EB] bg-white px-3.5 py-1 text-xs font-medium text-[#0B1F3A]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#7BA83B]" />
                Mill Quality Control
              </span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
                Mill Quality Assurance Process
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {QUALITY_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.step} delay={idx * 0.06}>
                <div className="flex h-full flex-col justify-between rounded-xl border border-[#E2E6EB] bg-white p-6">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#1B6B88]">
                        Stage {pillar.step}
                      </span>
                      <ShieldCheck className="h-4 w-4 text-[#7BA83B]" />
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-bold text-[#0B1F3A]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
