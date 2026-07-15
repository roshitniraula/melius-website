"use client"

import { motion, useReducedMotion } from "framer-motion"

export default function HeroAnimation() {
  const prefersReduced = useReducedMotion()

  return (
    <div className="relative z-10">
      <motion.div
        initial={{ opacity: 0, y: prefersReduced ? 0 : 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: prefersReduced ? 0.2 : 0.9, ease: [0.25, 0.1, 0.25, 1] }}
        className="flex justify-center px-6"
      >
        <span
          className="font-display font-bold text-cream uppercase"
          style={{
            fontSize: "clamp(40px, 8vw, 92px)",
            letterSpacing: "0.12em",
            textShadow: "0 8px 40px rgba(0,0,0,0.6)",
            lineHeight: 1,
          }}
        >
          MELIUS
        </span>
      </motion.div>

      <motion.div
        className="mt-4 flex gap-4 justify-center flex-wrap"
        style={{ fontSize: "clamp(11px, 1.4vw, 13px)", letterSpacing: "0.3em" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: prefersReduced ? 0.2 : 0.8, delay: prefersReduced ? 0 : 0.3 }}
      >
        {["MARKETING", "BRANDING", "CULTURE"].map((word, i) => (
          <span key={word} className="flex items-center gap-5 font-bold text-cream">
            {i > 0 && <span className="opacity-40">/</span>}
            {word}
          </span>
        ))}
      </motion.div>
    </div>
  )
}
