"use client";

import React from "react";
import { motion } from "motion/react";

export function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedNumber({
  value,
  formatter,
  className = "",
}: {
  value: number;
  formatter: (n: number) => string;
  className?: string;
}) {
  return (
    <motion.span
      key={Math.round(value * 100)}
      initial={{ opacity: 0.65, y: 3 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={className}
    >
      {formatter(value)}
    </motion.span>
  );
}
