"use client";

import { motion, useReducedMotion } from "framer-motion";

type Direction = "up" | "left" | "right" | "none";

const offset = (direction: Direction) => {
  switch (direction) {
    case "left":
      return { x: -30, y: 0 };
    case "right":
      return { x: 30, y: 0 };
    case "none":
      return { x: 0, y: 0 };
    default:
      return { x: 0, y: 30 };
  }
};

export default function Reveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  direction?: Direction;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? undefined : { opacity: 0, ...offset(direction) }}
      whileInView={reduce ? undefined : { opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
