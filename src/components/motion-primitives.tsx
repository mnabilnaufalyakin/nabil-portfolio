"use client";

import * as React from "react";
import { motion, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";

const reducedQuery = "(prefers-reduced-motion: reduce)";

function subscribeMotion(onChange: () => void) {
  const media = window.matchMedia(reducedQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export function usePrefersReducedMotion() {
  return React.useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(reducedQuery).matches,
    () => false,
  );
}

interface BlurFadeProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  yOffset?: number;
  inView?: boolean;
}

export function BlurFade({
  children,
  delay = 0,
  duration = 0.45,
  yOffset = 12,
  inView = true,
  className,
  ...props
}: BlurFadeProps) {
  const reduced = usePrefersReducedMotion();

  return (
    <motion.div
      data-blur-fade=""
      initial={reduced ? false : { opacity: 0, y: yOffset, filter: "blur(4px)" }}
      whileInView={
        inView && !reduced
          ? { opacity: 1, y: 0, filter: "blur(0px)" }
          : undefined
      }
      animate={reduced || !inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: reduced ? 0 : duration,
        delay: reduced ? 0 : delay,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className={cn(className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

interface EmeraldFrameProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function EmeraldFrame({
  children,
  className,
  ...props
}: EmeraldFrameProps) {
  return (
    <div
      className={cn(
        "relative rounded-2xl border border-emerald-500/25 bg-card/80 p-6 sm:p-8 shadow-sm ring-1 ring-inset ring-emerald-500/10 backdrop-blur-xs",
        className
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-emerald-500/10 blur-3xl"
      />
      <div className="relative">{children}</div>
    </div>
  );
}