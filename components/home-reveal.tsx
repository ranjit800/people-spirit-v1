"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

type HomeRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  trigger?: "load" | "view";
};

export function HomeReveal({ children, className, delay = 0, trigger = "view" }: HomeRevealProps) {
  const visible = { opacity: 1, y: 0 };

  return (
    <motion.div
      className={`home-reveal ${className ?? ""}`}
      initial={{ opacity: 0, y: 24 }}
      animate={trigger === "load" ? visible : undefined}
      whileInView={trigger === "view" ? visible : undefined}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
