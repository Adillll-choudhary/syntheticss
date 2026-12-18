"use client";

import React, { useEffect, useRef, useState } from "react";

interface CountUpNumberProps {
  target: number;
  className?: string;
}

/**
 * Renders the final numeric value on SSR and initial paint so it is never stuck at 0,
 * then performs a subtle scroll-triggered count-up when entering the viewport.
 */
export function CountUpNumber({ target, className = "" }: CountUpNumberProps) {
  const [display, setDisplay] = useState(target);
  const elRef = useRef<HTMLSpanElement>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = elRef.current;
    if (!el || hasAnimatedRef.current) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting || hasAnimatedRef.current) return;

        hasAnimatedRef.current = true;
        observer.disconnect();

        const startValue = Math.max(1, Math.round(target * 0.65));
        const duration = 650;
        const startTime = performance.now();

        const tick = (now: number) => {
          const progress = Math.min(1, (now - startTime) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(
            startValue + (target - startValue) * eased
          );
          setDisplay(current);
          if (progress < 1) {
            rafId = window.requestAnimationFrame(tick);
          } else {
            setDisplay(target);
          }
        };

        rafId = window.requestAnimationFrame(tick);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [target]);

  return (
    <span ref={elRef} className={className}>
      {display}
    </span>
  );
}
