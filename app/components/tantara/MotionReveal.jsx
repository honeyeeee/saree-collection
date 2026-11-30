"use client";

import { motion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1];

export function MotionReveal({
  children,
  delay = 0,
  y = 24,
  duration = 0.75,
  className = "",
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
