"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/companyData";
import { Reveal } from "@/components/MotionPrimitives";

export function FaqAccordionClient() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <Reveal key={item.question} delay={idx * 0.04}>
            <div className="overflow-hidden rounded-xl border border-[#E2E6EB] bg-white">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="font-heading text-base font-bold text-[#0B1F3A] sm:text-lg">
                  {item.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-[#1B6B88] transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-[#E2E6EB] bg-[#F7F7F5]/70 px-6 py-4 text-sm leading-relaxed text-[#64748B]">
                  {item.answer}
                </div>
              )}
            </div>
          </Reveal>
        );
      })}
    </div>
  );
}
