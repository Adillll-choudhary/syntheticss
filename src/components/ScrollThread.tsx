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
 * begins strictly AFTER the hero section and draws smoothly down toward the footer
 * with scroll progress and subtle horizontal mouse sway.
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
  const swayPrimary = useTransform(smoothMouseX, [-1, 1], [-12, 12]);
  const swayPly = useTransform(smoothMouseX, [-1, 1], [10, -10]);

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

  // Starts cleanly at the top of the post-hero wrapper (after Hero & Marquee)
  const DESKTOP_THREAD =
    "M 64 16 " +
    "C 18 110, 114 210, 56 320 " +
    "C 22 390, 88 470, 128 530 " +
    // Left-margin curlicue loop
    "C 182 592, 112 680, 62 640 " +
    "C 24 610, 74 548, 108 602 " +
    // Sweep across section transition to right lane
    "C 164 695, 220 820, 540 855 " +
    "C 880 890, 1265 870, 1368 960 " +
    // Right-margin curlicue loop
    "C 1418 1002, 1412 1085, 1352 1082 " +
    "C 1300 1079, 1306 1012, 1364 1028 " +
    "C 1416 1044, 1394 1180, 1344 1260 " +
    // Figure-8 bow knot on right margin
    "C 1316 1305, 1396 1322, 1398 1284 " +
    "C 1400 1246, 1316 1286, 1348 1350 " +
    "C 1384 1420, 1398 1580, 1360 1710 " +
    // Flowing drape back to left lane
    "C 1315 1840, 1040 1875, 720 1895 " +
    "C 390 1915, 115 1935, 58 2035 " +
    // Second left-margin loop + figure-8 knot
    "C 16 2110, 108 2175, 126 2128 " +
    "C 142 2086, 54 2084, 52 2170 " +
    "C 50 2290, 26 2440, 72 2570 " +
    "C 102 2645, 36 2685, 34 2640 " +
    "C 32 2595, 104 2635, 76 2725 " +
    // Final sweep down toward the Footer reaching hands
    "C 42 2840, 420 2960, 720 3040 " +
    "C 1010 3120, 1340 3170, 1372 3320 " +
    "C 1396 3430, 1318 3510, 1358 3580 " +
    "C 1388 3630, 1180 3710, 720 3780";

  const MOBILE_THREAD =
    "M 20 16 " +
    "C 6 140, 42 240, 18 360 " +
    "C 6 420, 48 470, 26 520 " +
    "C 8 555, 44 555, 28 508 " +
    "C 14 465, 12 620, 22 780 " +
    "C 36 920, 340 950, 368 1080 " +
    "C 386 1160, 342 1190, 362 1235 " +
    "C 382 1280, 342 1300, 368 1390 " +
    "C 384 1580, 364 1880, 356 2110 " +
    "C 344 2280, 40 2320, 22 2480 " +
    "C 8 2610, 48 2670, 22 2740 " +
    "C 10 2920, 18 3260, 28 3560 " +
    "C 46 3760, 348 3820, 368 4060 " +
    "C 382 4260, 360 4460, 195 4580";

  return (
    <div ref={containerRef} className="relative">
      <div
        className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
        aria-hidden="true"
      >
        {/* Desktop Spun Thread SVG */}
        <svg
          viewBox="0 0 1440 3800"
          preserveAspectRatio="xMidYMin slice"
          className="hidden h-full w-full md:block"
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
            d={DESKTOP_THREAD}
            stroke="#0B1F3A"
            strokeOpacity="0.08"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          <motion.path
            d={DESKTOP_THREAD}
            stroke="url(#yarnCoreD)"
            strokeWidth="3.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              pathLength: drawProgress,
              x: swayPrimary,
            }}
          />

          <motion.path
            d={DESKTOP_THREAD}
            stroke="#FFFFFF"
            strokeOpacity="0.52"
            strokeWidth="1.25"
            strokeDasharray="4 6"
            strokeLinecap="round"
            style={{
              pathLength: drawProgress,
              x: swayPly,
            }}
          />

          <motion.path
            d={DESKTOP_THREAD}
            stroke="#0B1F3A"
            strokeOpacity="0.3"
            strokeWidth="1.3"
            strokeDasharray="3 8"
            strokeDashoffset="4"
            strokeLinecap="round"
            style={{
              pathLength: drawProgress,
              x: swayPrimary,
            }}
          />
        </svg>

        {/* Mobile Spun Thread SVG */}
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
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ pathLength: drawProgress }}
          />

          <motion.path
            d={MOBILE_THREAD}
            stroke="#FFFFFF"
            strokeOpacity="0.45"
            strokeWidth="1"
            strokeDasharray="3 5"
            strokeLinecap="round"
            style={{ pathLength: drawProgress }}
          />
        </svg>

        {/* Right-rail subtle shuttle marker (fades in only after hero) */}
        <motion.div
          style={{ top: shuttleY, opacity: shuttleOpacity }}
          className="fixed right-3 z-30 hidden lg:flex flex-col items-center"
        >
          <div className="h-3.5 w-3.5 rounded-full border-2 border-white bg-[#7BA83B] shadow-md ring-2 ring-[#1B6B88]/30" />
        </motion.div>
      </div>

      <div className="relative z-10">{children}</div>
    </div>
  );
}
