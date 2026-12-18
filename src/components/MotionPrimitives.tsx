"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import type { ReactNode } from "react";

/**
 * Top 2.5px reading progress indicator across pages.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 right-0 left-0 z-[60] h-[2.5px] origin-left bg-gradient-to-r from-[#1B6B88] to-[#7BA83B]"
      aria-hidden="true"
    />
  );
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className = "" }: RevealProps) {
  return <div className={className}>{children}</div>;
}

/**
 * Editorial heading container.
 * Renders visibly at full opacity in initial SSR HTML so below-the-fold sections
 * are never hidden before client hydration.
 */
export function LineReveal({ children, className = "" }: RevealProps) {
  return <div className={className}>{children}</div>;
}

/**
 * Subtle vertical GPU parallax image container on scroll.
 */
export function ParallaxImageBox({
  children,
  className = "",
  offset = 36,
}: {
  children: ReactNode;
  className?: string;
  offset?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="h-[116%] w-full -mt-[8%]">
        {children}
      </motion.div>
    </div>
  );
}
