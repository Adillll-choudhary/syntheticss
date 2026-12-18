"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { ScrollProgressBar } from "./MotionPrimitives";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgressBar />
      {children}
    </MotionConfig>
  );
}
