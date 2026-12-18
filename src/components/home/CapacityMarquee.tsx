import React from "react";

const TICKER_ITEMS = [
  "100 Sulzer PU & Rapier SM-93 Looms",
  "3.5–4 Lakh Metres Monthly Shirting",
  "24 Circular Knitting Machines",
  "50–60 Tonnes Monthly Knit Capacity",
  "Wellknit • Pai Lung • Bai Yuan • Welltex • Unitex",
  "500 kg Shirting MOQ • 1 Tonne Knits MOQ",
  "Est. 2000 • Mumbai & Bhiwandi",
] as const;

export function CapacityMarquee() {
  return (
    <div
      aria-label="Manufacturing Highlights"
      className="w-full overflow-hidden border-y border-white/10 bg-[#0B1F3A] py-3.5 text-white"
    >
      <div className="animate-ticker items-center">
        {[0, 1].map((dup) => (
          <div
            key={dup}
            aria-hidden={dup === 1 ? "true" : undefined}
            className={`flex shrink-0 items-center ${
              dup === 1 ? "motion-reduce:hidden" : ""
            }`}
          >
            {TICKER_ITEMS.map((item) => (
              <div
                key={`${dup}-${item}`}
                className="flex items-center gap-4 px-5 text-xs font-medium tracking-wide text-slate-200 sm:text-sm"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#94C947]" />
                <span className="whitespace-nowrap">{item}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
