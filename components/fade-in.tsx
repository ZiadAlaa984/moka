"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type FadeInProps = {
  children: ReactNode;
  className?: string;
  /** stagger delay in seconds, e.g. index * 0.1 for lists */
  delay?: number;
  /** distance content travels in from, in px */
  y?: number;
};

/**
 * Wrap any section/block to have it fade + slide in once when it
 * scrolls into view. Plays once (viewport.once = true), respects
 * prefers-reduced-motion.
 *
 * Usage:
 *   <FadeIn><Testimonials01 /></FadeIn>
 */
export function FadeIn({ children, className, delay = 0, y = 24 }: FadeInProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}