"use client";

import React, { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import type { ReactNode } from "react";

/**
 * Wraps post-hero page sections so the tactile looped & knotted spun thread
 * begins strictly AFTER the hero section and stays safely inside the outer
 * margin gutters—never crossing over cards, text, or buttons.
 */
export function PostHeroThreadWrapper({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 85%", "end 95%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    restDelta: 0.001,
  });

  const mouseRatio = useMotionValue(0);
  const smoothMouseX = useSpring(mouseRatio, { stiffness: 55, damping: 18 });
  const swayPrimary = useTransform(smoothMouseX, [-1, 1], [-8, 8]);
  const swayPly = useTransform(smoothMouseX, [-1, 1], [6, -6]);

  const drawProgress = useTransform(smoothProgress, [0, 1], [0.02, 1]);
  const shuttleY = useTransform(smoothProgress, [0, 1], ["12%", "92%"]);
  const shuttleOpacity = useTransform(smoothProgress, [0, 0.05], [0, 1]);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (window.innerWidth < 768) return;
      mouseRatio.set((e.clientX / window.innerWidth) * 2 - 1);
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [mouseRatio]);

  // Left outer gutter (x = 14..58 inside 1440px, clear of max-w-7xl at x = 80)
  const DESKTOP_LEFT_THREAD =
    "M 34 16 " +
    "C 14 140, 52 260, 28 380 " +
    "C 12 455, 56 510, 48 560 " +
    "C 42 602, 14 580, 26 532 " +
    "C 36 492, 54 640, 32 820 " +
    "C 14 980, 52 1140, 34 1320 " +
    "C 18 1440, 56 1510, 46 1565 " +
    "C 36 1615, 14 1585, 28 1538 " +
    "C 40 1498, 52 1700, 30 1940 " +
    "C 14 2120, 54 2280, 32 2480 " +
    "C 16 2595, 56 2660, 46 2715 " +
    "C 36 2765, 16 2735, 28 2690 " +
    "C 40 2650, 52 2900, 32 3220 " +
    "C 16 3460, 48 3640, 34 3780";

  // Right outer gutter (x = 1384..1426 inside 1440px, clear of max-w-7xl at x = 1360)
  const DESKTOP_RIGHT_THREAD =
    "M 1406 24 " +
    "C 1424 180, 1388 320, 1408 480 " +
    "C 1426 610, 1386 670, 1396 720 " +
    "C 1404 762, 1426 736, 1412 690 " +
    "C 1400 652, 1388 860, 1408 1080 " +
    "C 1424 1260, 1388 1440, 1406 1640 " +
    "C 1424 1765, 1386 1830, 1396 1885 " +
    "C 1404 1930, 1426 1900, 1412 1855 " +
    "C 1400 1815, 1388 2060, 1408 2320 " +
    "C 1424 2560, 1388 2780, 1406 3040 " +
    "C 1422 3280, 1392 3540, 1406 3780";

  // Mobile left outer rail (x = 4..11 inside 390px, strictly clear of px-4 = 16px cards/buttons)
  const MOBILE_THREAD =
    "M 7 16 " +
    "C 4 220, 11 440, 7 680 " +
    "C 4 920, 11 1160, 7 1420 " +
    "C 4 1680, 11 1940, 7 2220 " +
    "C 4 2500, 11 2780, 7 3080 " +
    "C 4 3380, 11 3680, 7 4000 " +
    "C 4 4260, 10 4440, 7 4580";

  return (
    <div ref={containerRef} className="relative overflow-x-clip">
      <div
        className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
        aria-hidden="true"
      >
        {/* Desktop Margin-Safe Spun Thread SVG (only shown on xl+ where side gutters exist) */}
        <svg
          viewBox="0 0 1440 3800"
          preserveAspectRatio="xMidYMin slice"
          className="hidden h-full w-full xl:block"
          fill="none"
        >
          <defs>
            <linearGradient id="yarnCoreD" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1B6B88" />
              <stop offset="45%" stopColor="#7BA83B" />
              <stop offset="78%" stopColor="#1B6B88" />
              <stop offset="100%" stopColor="#94C947" />
            </linearGradient>
          </defs>

          <path
            d={DESKTOP_LEFT_THREAD}
            stroke="#0B1F3A"
            strokeOpacity="0.08"
            strokeWidth="2"
            strokeLinecap="round"
          />

          <motion.path
            d={DESKTOP_LEFT_THREAD}
            stroke="url(#yarnCoreD)"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ pathLength: drawProgress, x: swayPrimary }}
          />
          <motion.path
            d={DESKTOP_LEFT_THREAD}
            stroke="#FFFFFF"
            strokeOpacity="0.48"
            strokeWidth="1.1"
            strokeDasharray="4 6"
            strokeLinecap="round"
            style={{ pathLength: drawProgress, x: swayPly }}
          />

          <motion.path
            d={DESKTOP_RIGHT_THREAD}
            stroke="url(#yarnCoreD)"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ pathLength: drawProgress, x: swayPly }}
          />
          <motion.path
            d={DESKTOP_RIGHT_THREAD}
            stroke="#FFFFFF"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeDasharray="4 6"
            strokeLinecap="round"
            style={{ pathLength: drawProgress, x: swayPrimary }}
          />
        </svg>

        {/* Mobile Margin-Safe Edge Thread SVG (strictly inside outer 11px gutter) */}
        <svg
          viewBox="0 0 390 4600"
          preserveAspectRatio="xMidYMin slice"
          className="block h-full w-full md:hidden"
          fill="none"
        >
          <defs>
            <linearGradient id="yarnCoreM" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1B6B88" />
              <stop offset="50%" stopColor="#7BA83B" />
              <stop offset="100%" stopColor="#94C947" />
            </linearGradient>
          </defs>

          <motion.path
            d={MOBILE_THREAD}
            stroke="url(#yarnCoreM)"
            strokeWidth="2.4"
            strokeLinecap="round"
            style={{ pathLength: drawProgress }}
          />
        </svg>

        {/* Right-rail subtle shuttle marker */}
        <motion.div
          style={{ top: shuttleY, opacity: shuttleOpacity }}
          className="fixed right-3 z-30 hidden xl:flex flex-col items-center"
        >
          <div className="h-3 w-3 rounded-full border-2 border-white bg-[#7BA83B] shadow-md ring-2 ring-[#1B6B88]/30" />
        </motion.div>
      </div>

      <div className="relative z-10">{children}</div>
    </div>
  );
}
