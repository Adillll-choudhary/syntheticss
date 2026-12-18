import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Handshake,
  Scale,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  CLIENT_SECTORS,
  CORE_VALUES,
  LEGACY_MILESTONES,
} from "@/lib/companyData";
import { PageHeader } from "@/components/PageHeader";
import { LineReveal, Reveal } from "@/components/MotionPrimitives";

import { SITE_URL } from "@/lib/companyData";

export const metadata: Metadata = {
  title: "Three-Generation Legacy Since 2000",
  description:
    "Founded in 2000 by Mr. Manakchand Rameshwar Agarwal and led by Director Mr. Hitesh Agarwal—over 25 years of grey fabric manufacturing in Bhiwandi & Mumbai.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "Three-Generation Legacy Since 2000 | Radhe Radhe Synthetics",
    description:
      "Over 25 years of grey (unfinished) fabric manufacturing stewardship in Bhiwandi & Mumbai.",
    url: `${SITE_URL}/about`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Three-Generation Legacy Since 2000 | Radhe Radhe Synthetics",
    description:
      "Over 25 years of grey (unfinished) fabric manufacturing stewardship in Bhiwandi & Mumbai.",
  },
};

const VALUE_ICONS = [ShieldCheck, Scale, Handshake, Sparkles] as const;

export default function AboutPage() {
  return (
    <>
      <PageHeader
        pillLabel="Three-Generation Legacy"
        title="Over Two Decades of Textile Trust Since 2000."
        description="Founded on family integrity and built into a 100-loom weaving and 24-machine circular knitting enterprise serving India's apparel and fabric conversion ecosystem."
        currentPage="About"
        path="/about"
      />

      {/* Editorial Story & Milestones */}
      <section className="border-b border-[#E2E6EB] bg-[#F7F7F5] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E2E6EB] bg-white px-3.5 py-1 text-xs font-medium text-[#0B1F3A]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#7BA83B]" />
                Our Story
              </span>
              <LineReveal>
                <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
                  From Foundation in 2000 to Modern Mill Scale.
                </h2>
              </LineReveal>
              <div className="mt-6 space-y-4 text-[16px] leading-relaxed text-[#64748B]">
                <p>
                  Founded in <strong className="font-semibold text-[#0B1F3A]">2000</strong>{" "}
                  by{" "}
                  <strong className="font-semibold text-[#0B1F3A]">
                    Mr. Manakchand Rameshwar Agarwal
                  </strong>
                  , expanded alongside{" "}
                  <strong className="font-semibold text-[#0B1F3A]">
                    Mrs. Kalawati Devi Agarwal
                  </strong>{" "}
                  and{" "}
                  <strong className="font-semibold text-[#0B1F3A]">
                    Mr. Kamal Kishore Agarwal
                  </strong>
                  , and now led by third-generation Director{" "}
                  <strong className="font-semibold text-[#0B1F3A]">
                    Mr. Hitesh Agarwal
                  </strong>
                  —Radhe Radhe Synthetics Pvt. Ltd. unites over two decades of
                  textile trust with modern operational precision.
                </p>
                <p>
                  Operating seamlessly between our corporate office in Goregaon
                  East, Mumbai and our Bhiwandi production campus, we deliver
                  3.5–4 Lakh metres of grey shirting and 50–60 tonnes of
                  circular knitted fabric every month.
                </p>
              </div>
              <div className="mt-7">
                <Link
                  href="/infrastructure"
                  className="inline-flex items-center gap-2 rounded-full bg-[#7BA83B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#658D2E]"
                >
                  <span>Explore Our Bhiwandi Mill</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <div className="space-y-4 lg:col-span-6">
              {LEGACY_MILESTONES.map((milestone, idx) => (
                <Reveal key={milestone.year} delay={idx * 0.08}>
                  <div className="rounded-2xl border border-[#E2E6EB] bg-white p-6 sm:p-7">
                    <span className="font-mono text-xs font-semibold text-[#1B6B88]">
                      {milestone.year}
                    </span>
                    <h3 className="mt-1.5 font-heading text-xl font-bold text-[#0B1F3A]">
                      {milestone.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                      {milestone.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-b border-[#E2E6EB] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E2E6EB] bg-[#F7F7F5] px-3.5 py-1 text-xs font-medium text-[#0B1F3A]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#1B6B88]" />
                Guiding Principles
              </span>
              <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
                Our Four Core Values
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((value, idx) => {
              const Icon = VALUE_ICONS[idx];
              return (
                <Reveal key={value.title} delay={idx * 0.06}>
                  <div className="flex h-full flex-col justify-between rounded-xl border border-[#E2E6EB] bg-[#F7F7F5] p-6">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold text-[#1B6B88]">
                          {value.index}
                        </span>
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E6EB] bg-white text-[#7BA83B]">
                          <Icon className="h-4 w-4" />
                        </div>
                      </div>
                      <h3 className="mt-4 font-heading text-lg font-bold text-[#0B1F3A]">
                        {value.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                        {value.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="bg-[#0B1F3A] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-medium text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#94C947]" />
                  Partner Ecosystem
                </span>
                <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Who We Supply
                </h2>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#7BA83B] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#658D2E]"
              >
                <span>Partner With Us</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CLIENT_SECTORS.map((sector, idx) => (
              <Reveal key={sector} delay={idx * 0.04}>
                <div className="flex items-center gap-3.5 rounded-xl border border-white/12 bg-white/[0.04] p-5">
                  <Building2 className="h-5 w-5 shrink-0 text-[#94C947]" />
                  <span className="font-heading text-base font-bold text-white">
                    {sector}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
