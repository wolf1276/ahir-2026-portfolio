"use client";

import { motion, useReducedMotion } from "motion/react";

export default function ProjectReveal({ children }: { children: React.ReactNode }) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      className="manual-project-reveal-group"
      initial={reducedMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.14 } } }}
    >
      {children}
    </motion.div>
  );
}

export function ProjectRevealPart({ children }: { children: React.ReactNode }) {
  const reducedMotion = useReducedMotion();
  return (
    <motion.div
      className="manual-project-reveal-part"
      variants={{ hidden: { opacity: 0, y: reducedMotion ? 0 : 36 }, visible: { opacity: 1, y: 0 } }}
      transition={{ duration: reducedMotion ? 0 : 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
