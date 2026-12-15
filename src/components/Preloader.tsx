"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";

export function Preloader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const prefersReduced = useReducedMotion();

  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!isHome || prefersReduced) return;

    const exitTimer = window.setTimeout(() => setExiting(true), 1350);
    const doneTimer = window.setTimeout(() => setDone(true), 1950);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [isHome, prefersReduced]);

  const showPreloader = isHome && !prefersReduced && !done;

  if (!isHome) return null;

  return (
    <AnimatePresence>
      {showPreloader && (
        <motion.div
          key="rrs-preloader"
          initial={{ opacity: 1 }}
          animate={{ opacity: exiting ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className={`fixed inset-0 z-[100] flex flex-col justify-between bg-[#0B1F3A] px-4 py-6 text-white sm:px-8 sm:py-8 ${
            exiting ? "pointer-events-none" : ""
          }`}
          aria-hidden="true"
        >
          {/* Top Full-Width Masked Display Title (mirrors Davaris preloader) */}
          <div className="w-full overflow-hidden pt-2">
            <motion.div
              initial={{ y: "105%" }}
              animate={
                exiting
                  ? { y: "-12%", scale: 0.22, opacity: 0 }
                  : { y: "0%", scale: 1, opacity: 1 }
              }
              transition={{
                duration: exiting ? 0.55 : 0.78,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="origin-top text-center font-heading text-[11.2vw] font-medium uppercase leading-[0.88] tracking-[0.03em] text-white/95 select-none whitespace-nowrap"
            >
              RADHE RADHE
            </motion.div>
          </div>

          {/* Middle Row: EST. (left) and 2000 (right) */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: exiting ? 0 : 1, y: exiting ? -6 : 0 }}
            transition={{ duration: 0.45, delay: exiting ? 0 : 0.35 }}
            className="flex w-full items-center justify-between px-1 text-xs font-medium uppercase tracking-[0.22em] text-slate-300 sm:text-sm"
          >
            <span>EST.</span>
            <span>2000</span>
          </motion.div>

          {/* Bottom Center Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: exiting ? 0 : 1, y: exiting ? -6 : 0 }}
            transition={{ duration: 0.45, delay: exiting ? 0 : 0.45 }}
            className="pb-2 text-center text-[11px] font-medium uppercase tracking-[0.26em] text-[#94C947] sm:text-xs"
          >
            GREY TEXTILE EXCELLENCE
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
