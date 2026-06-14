"use client"

import { motion, useReducedMotion } from "framer-motion"
import { ReactNode } from "react"

interface Props {
  children: ReactNode
  className?: string
  delay?: number
  direction?: "up" | "left" | "none"
}

export default function AnimatedSection({
  children,
  className = "",
  delay = 0,
  direction = "up",
}: Props) {
  const prefersReduced = useReducedMotion()

  const initial = prefersReduced
    ? { opacity: 0 }
    : direction === "up"
    ? { opacity: 0, y: 28 }
    : direction === "left"
    ? { opacity: 0, x: -28 }
    : { opacity: 0 }

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: prefersReduced ? 0.15 : 0.7,
        delay: prefersReduced ? 0 : delay,
        ease: [0.25, 0.1, 0.25, 1],
      }}
    >
      {children}
    </motion.div>
  )
}
