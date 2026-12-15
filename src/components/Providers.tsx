"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { ScrollProgressBar } from "./MotionPrimitives";
import { Preloader } from "./Preloader";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <Preloader />
      <ScrollProgressBar />
      {children}
    </MotionConfig>
  );
}
