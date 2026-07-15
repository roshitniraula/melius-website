"use client"

import { motion, useReducedMotion } from "framer-motion"
import type { CSSProperties, ReactNode } from "react"

interface Props {
  children: ReactNode
  dimClassName: string
  revealClassName: string
  style?: CSSProperties
  delay?: number
}

// Renders the text twice, stacked: a dim base layer (always visible, sets
// layout size) and a reveal layer clipped to nothing. On first scroll into
// view, the reveal layer wipes in left-to-right and — because viewport.once
// is true — never resets, so it stays locked in on scroll-back-up.
export default function WipeText({ children, dimClassName, revealClassName, style, delay = 0 }: Props) {
  const prefersReduced = useReducedMotion()

  return (
    <span className="relative inline-block">
      <span className={dimClassName} style={style}>
        {children}
      </span>
      <motion.span
        aria-hidden="true"
        className={`absolute inset-0 ${revealClassName}`}
        style={style}
        initial={{ clipPath: prefersReduced ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)" }}
        whileInView={{ clipPath: "inset(0 0% 0 0)" }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{
          duration: prefersReduced ? 0 : 0.9,
          delay: prefersReduced ? 0 : delay,
          ease: [0.65, 0, 0.35, 1],
        }}
      >
        {children}
      </motion.span>
    </span>
  )
}
