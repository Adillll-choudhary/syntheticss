import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { COMPANY_INFO, SITE_URL } from "@/lib/companyData";
import { PageHeader } from "@/components/PageHeader";
import { FaqAccordionClient } from "@/components/pages/FaqAccordionClient";
import { Reveal } from "@/components/MotionPrimitives";
import { FaqStructuredData } from "@/components/StructuredData";

export const metadata: Metadata = {
  title: "Grey Fabric Procurement FAQ",
  description:
    "Buyer answers on grey (unfinished) fabric MOQs (500 kg shirting, 1 Tonne knits), monthly Bhiwandi capacity, mill visits, and sampling.",
  alternates: { canonical: "/faq" },
  openGraph: {
    title: "Grey Fabric Procurement FAQ | Radhe Radhe Synthetics",
    description:
      "MOQs, monthly capacities, Bhiwandi mill setup, and bulk procurement answers for grey fabric buyers.",
    url: `${SITE_URL}/faq`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Grey Fabric Procurement FAQ | Radhe Radhe Synthetics",
    description:
      "MOQs, monthly capacities, Bhiwandi mill setup, and bulk procurement answers for grey fabric buyers.",
  },
};

export default function FaqPage() {
  return (
    <>
      <FaqStructuredData />
      <PageHeader
        pillLabel="Procurement Guide"
        title="Frequently Asked Questions"
        description="Clear specifications on minimum order quantities, monthly capacities, mill visits, and sampling protocols."
        currentPage="FAQ"
        path="/faq"
      />

      <section className="bg-[#F7F7F5] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <FaqAccordionClient />
            </div>

            <Reveal delay={0.08} className="lg:col-span-4">
              <div className="rounded-2xl border border-[#E2E6EB] bg-white p-6 sm:p-7">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#E2E6EB] bg-[#F7F7F5] px-3 py-1 text-xs font-medium text-[#0B1F3A]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#7BA83B]" />
                  Quick Reference
                </span>
                <h2 className="mt-3 font-heading text-xl font-bold text-[#0B1F3A]">
                  Bulk Order Summary
                </h2>
                <dl className="mt-5 divide-y divide-[#E2E6EB] border-y border-[#E2E6EB] text-sm">
                  <div className="flex justify-between py-3">
                    <dt className="text-[#64748B]">Supply Scope</dt>
                    <dd className="font-semibold text-[#0B1F3A]">
                      Grey (Unfinished) Only
                    </dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-[#64748B]">Shirting MOQ</dt>
                    <dd className="font-mono font-semibold text-[#0B1F3A]">
                      500 kg
                    </dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-[#64748B]">Knitting MOQ</dt>
                    <dd className="font-mono font-semibold text-[#0B1F3A]">
                      1 Tonne Min
                    </dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-[#64748B]">Shirting Capacity</dt>
                    <dd className="font-mono font-semibold text-[#0B1F3A]">
                      3.5–4 Lakh m/mo
                    </dd>
                  </div>
                  <div className="flex justify-between py-3">
                    <dt className="text-[#64748B]">Knitting Capacity</dt>
                    <dd className="font-mono font-semibold text-[#0B1F3A]">
                      50–60 Tonnes/mo
                    </dd>
                  </div>
                </dl>
                <p className="mt-3 text-xs leading-relaxed text-[#64748B]">
                  Delivery timelines depend on order size and fabric
                  specifications.
                </p>

                <div className="mt-6 space-y-2.5">
                  <Link
                    href="/contact"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#7BA83B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#658D2E]"
                  >
                    <span>Request Bulk Quote</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={COMPANY_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#E2E6EB] bg-[#F7F7F5] px-5 py-3 text-sm font-semibold text-[#0B1F3A] hover:border-[#1B6B88]/40"
                  >
                    <MessageCircle className="h-4 w-4 text-[#1B6B88]" />
                    <span>WhatsApp Quick Chat</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
