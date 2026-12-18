"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, MessageCircle } from "lucide-react";
import { COMPANY_INFO, FAQ_ITEMS, QUALITY_PILLARS } from "@/lib/companyData";
import { Reveal } from "@/components/MotionPrimitives";

export function VerticalProcessAndFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const topFaqs = FAQ_ITEMS;

  return (
    <>
      {/* Banswara Syntex-inspired 4-Step Integrated Mill Process */}
      <section className="border-t border-[#E2E6EB] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#E2E6EB] bg-[#F7F7F5] px-3.5 py-1 text-xs font-medium text-[#0B1F3A]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#7BA83B]" />
                  Quality Assurance
                </span>
                <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-4xl">
                  From Yarn Lot to Mill Dispatch
                </h2>
              </div>
              <Link
                href="/infrastructure#quality"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B6B88] hover:text-[#0B1F3A]"
              >
                <span>View Full Mill Standards</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {QUALITY_PILLARS.map((pillar, idx) => (
              <Reveal key={pillar.step} delay={idx * 0.05}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-[#E2E6EB] bg-[#F7F7F5] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#1B6B88]/40 hover:shadow-md">
                  <div>
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0B1F3A] font-mono text-xs font-semibold text-white">
                      {pillar.step}
                    </span>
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

      {/* Compact FAQ + Direct Mill Inquiry CTA */}
      <section className="border-t border-[#E2E6EB] bg-[#F7F7F5] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <Reveal>
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#E2E6EB] bg-white px-3.5 py-1 text-xs font-medium text-[#0B1F3A]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#1B6B88]" />
                      FAQ
                    </span>
                    <h2 className="mt-3 font-heading text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-3xl">
                      Buyer Questions
                    </h2>
                  </div>
                  <Link
                    href="/faq"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1B6B88] hover:underline"
                  >
                    <span>All FAQs</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Reveal>

              <div className="mt-6 space-y-3">
                {topFaqs.map((item, idx) => {
                  const isOpen = openIndex === idx;
                  const panelId = `home-faq-panel-${idx}`;
                  return (
                    <div
                      key={item.question}
                      className="overflow-hidden rounded-xl border border-[#E2E6EB] bg-white"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenIndex(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                      >
                        <span className="font-heading text-sm font-bold text-[#0B1F3A] sm:text-base">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#1B6B88] transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <div
                        id={panelId}
                        aria-hidden={!isOpen}
                        className={`grid transition-[grid-template-rows] duration-200 motion-reduce:transition-none ${
                          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="border-t border-[#E2E6EB] bg-[#F7F7F5]/65 px-5 py-3.5 text-sm leading-relaxed text-[#64748B]">
                            {item.answer}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <Reveal delay={0.08} className="lg:col-span-5">
              <div className="rounded-2xl bg-[#0B1F3A] p-7 text-white sm:p-9">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#94C947]" />
                  Direct Mill Desk
                </span>
                <h3 className="mt-4 font-heading text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Ready to source grey shirting or circular knits?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Request fabric swatches, monthly capacity slots, or bulk mill
                  pricing directly from our Goregaon East &amp; Bhiwandi team.
                </p>

                <div className="mt-6 space-y-2 border-y border-white/12 py-4 font-mono text-xs text-slate-200">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Supply Scope</span>
                    <span>GREY (UNFINISHED) ONLY</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Shirting MOQ</span>
                    <span>500 KG</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Knits MOQ</span>
                    <span>1 TONNE MIN</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Email</span>
                    <a
                      href={`mailto:${COMPANY_INFO.primaryEmail}`}
                      className="truncate hover:text-white"
                    >
                      {COMPANY_INFO.primaryEmail}
                    </a>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Phone / WhatsApp</span>
                    <a
                      href={COMPANY_INFO.telHref}
                      className="hover:text-[#94C947]"
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/contact"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#7BA83B] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#658D2E]"
                  >
                    <span>Request Quote</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={COMPANY_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/12"
                  >
                    <MessageCircle className="h-4 w-4 text-[#94C947]" />
                    <span>WhatsApp</span>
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
