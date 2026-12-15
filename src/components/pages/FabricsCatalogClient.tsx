"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  Check,
  Cpu,
  Gauge,
  Layers,
  PackageCheck,
} from "lucide-react";
import { FABRIC_PORTFOLIO } from "@/lib/companyData";
import { Reveal } from "@/components/MotionPrimitives";

type FilterDivision = "all" | "weaving" | "knitting";

export function FabricsCatalogClient() {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("division");
  const defaultFilter: FilterDivision =
    initialParam === "weaving" || initialParam === "knitting"
      ? initialParam
      : "all";

  const [filter, setFilter] = useState<FilterDivision>(defaultFilter);

  const visibleCards =
    filter === "all"
      ? FABRIC_PORTFOLIO
      : FABRIC_PORTFOLIO.filter((c) => c.division === filter);

  return (
    <section className="bg-[#F7F7F5] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Interactive Division Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E6EB] pb-6">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: "all", label: "All Divisions (2)" },
                { id: "weaving", label: "Woven Grey Shirting" },
                { id: "knitting", label: "Circular Knitted Fabrics" },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-[#0B1F3A] text-white"
                      : "border border-[#E2E6EB] bg-white text-[#0B1F3A] hover:border-[#1B6B88]/50"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <span className="font-mono text-xs text-[#64748B]">
            Monthly Output: 3.5–4L Metres + 50–60 Tonnes
          </span>
        </div>

        {/* Detailed Product Cards */}
        <div className="mt-10 space-y-10">
          {visibleCards.map((card, idx) => (
            <Reveal key={card.id} delay={idx * 0.06}>
              <article className="overflow-hidden rounded-2xl border border-[#E2E6EB] bg-white shadow-xs">
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="relative min-h-[300px] border-b border-[#E2E6EB] bg-[#0B1F3A] lg:col-span-5 lg:border-r lg:border-b-0">
                    <Image
                      src={card.image}
                      alt={card.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover object-center"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#0B1F3A]/85 px-3 py-1 text-xs font-medium text-white backdrop-blur-xs">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#94C947]" />
                        {card.division === "weaving"
                          ? "Woven Division"
                          : "Knitting Division"}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-9 lg:col-span-7">
                    <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-3xl">
                      {card.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                      {card.subtitle}
                    </p>

                    <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-[#E2E6EB] py-5 sm:grid-cols-2">
                      <div className="flex items-start gap-3">
                        <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#1B6B88]" />
                        <div>
                          <dt className="text-xs font-medium text-[#64748B]">
                            Fibers
                          </dt>
                          <dd className="mt-0.5 text-sm font-semibold text-[#0B1F3A]">
                            {card.fibers}
                          </dd>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Cpu className="mt-0.5 h-4 w-4 shrink-0 text-[#1B6B88]" />
                        <div>
                          <dt className="text-xs font-medium text-[#64748B]">
                            Machinery
                          </dt>
                          <dd className="mt-0.5 text-sm font-semibold text-[#0B1F3A]">
                            {card.machinery}
                          </dd>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Gauge className="mt-0.5 h-4 w-4 shrink-0 text-[#1B6B88]" />
                        <div>
                          <dt className="text-xs font-medium text-[#64748B]">
                            Monthly Output
                          </dt>
                          <dd className="mt-0.5 font-mono text-sm font-semibold text-[#0B1F3A]">
                            {card.monthlyOutput}
                          </dd>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <PackageCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#7BA83B]" />
                        <div>
                          <dt className="text-xs font-medium text-[#64748B]">
                            Minimum Order Qty
                          </dt>
                          <dd className="mt-0.5 font-mono text-sm font-semibold text-[#7BA83B]">
                            {card.moq}
                          </dd>
                        </div>
                      </div>
                    </dl>

                    <div className="mt-4 rounded-xl border border-[#E2E6EB] bg-[#F7F7F5] px-4 py-3 text-xs leading-relaxed text-[#0B1F3A]">
                      <span className="font-semibold text-[#1B6B88]">
                        Supply &amp; Lead Time:{" "}
                      </span>
                      <span>
                        Supplied exclusively in grey (unfinished) state.{" "}
                        {card.leadTime}
                      </span>
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                          Available Constructions
                        </h3>
                        <ul className="mt-2.5 space-y-2">
                          {card.constructions.map((item) => (
                            <li
                              key={item}
                              className="flex items-center gap-2 text-sm text-[#0B1F3A]"
                            >
                              <Check className="h-3.5 w-3.5 shrink-0 text-[#7BA83B]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                          Primary Applications
                        </h3>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {card.applications.map((app) => (
                            <span
                              key={app}
                              className="rounded-md border border-[#E2E6EB] bg-[#F7F7F5] px-2.5 py-1 text-xs font-medium text-[#0B1F3A]"
                            >
                              {app}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-7">
                      <Link
                        href={`/contact?category=${encodeURIComponent(
                          card.categoryValue
                        )}`}
                        className="inline-flex items-center gap-2 rounded-full bg-[#7BA83B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#658D2E]"
                      >
                        <span>{card.ctaLabel}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Comparison Matrix */}
        <Reveal delay={0.1}>
          <div className="mt-14 overflow-hidden rounded-2xl border border-[#E2E6EB] bg-white">
            <div className="border-b border-[#E2E6EB] bg-[#0B1F3A] px-6 py-4 text-white">
              <h2 className="font-heading text-lg font-bold">
                Quick Technical Comparison for Procurement Teams
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#E2E6EB] bg-[#F7F7F5] text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  <tr>
                    <th className="px-6 py-3.5">Specification</th>
                    <th className="px-6 py-3.5">Woven Grey Shirting</th>
                    <th className="px-6 py-3.5">Circular Knitted Fabrics</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E6EB] text-[#0B1F3A]">
                  <tr>
                    <td className="px-6 py-3.5 font-medium text-[#64748B]">
                      Fibers
                    </td>
                    <td className="px-6 py-3.5">Polyester &amp; Cotton Fabrics</td>
                    <td className="px-6 py-3.5">
                      Polyester (Garment &amp; Activewear) &amp; Cotton
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-3.5 font-medium text-[#64748B]">
                      Machinery Base
                    </td>
                    <td className="px-6 py-3.5">
                      100 Looms (Sulzer PU &amp; Rapier SM-93)
                    </td>
                    <td className="px-6 py-3.5">
                      24 Circular Machines (Single &amp; Double Jersey)
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-3.5 font-medium text-[#64748B]">
                      Monthly Output
                    </td>
                    <td className="px-6 py-3.5 font-mono font-semibold">
                      3.5 Lakh – 4 Lakh Metres
                    </td>
                    <td className="px-6 py-3.5 font-mono font-semibold">
                      50 – 60 Tonnes
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-3.5 font-medium text-[#64748B]">
                      Supply State
                    </td>
                    <td className="px-6 py-3.5">Grey (Unfinished) Only</td>
                    <td className="px-6 py-3.5">Grey (Unfinished) Only</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-3.5 font-medium text-[#64748B]">
                      Minimum Order Qty
                    </td>
                    <td className="px-6 py-3.5 font-mono font-semibold text-[#7BA83B]">
                      500 kg
                    </td>
                    <td className="px-6 py-3.5 font-mono font-semibold text-[#7BA83B]">
                      1 Tonne Minimum
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-3.5 font-medium text-[#64748B]">
                      Delivery Timeline
                    </td>
                    <td className="px-6 py-3.5 text-xs text-[#64748B]">
                      Delivery timelines depend on order size and fabric specifications.
                    </td>
                    <td className="px-6 py-3.5 text-xs text-[#64748B]">
                      Delivery timelines depend on order size and fabric specifications.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
