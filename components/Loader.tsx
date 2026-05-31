"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"

interface LoaderProps {
  onComplete: () => void
}

export default function Loader({ onComplete }: LoaderProps) {
  const [visible, setVisible] = useState(true)

  function handleFillComplete() {
    // Brief pause after fill, then slide up and reveal the site
    setTimeout(() => {
      setVisible(false)
      setTimeout(onComplete, 750)
    }, 400)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-maroon overflow-hidden"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* MELIUS letter fill animation */}
          <div className="relative select-none">
            {/* Ghost layer — very faint outline of the word */}
            <span
              className="block font-display leading-none tracking-[0.12em]"
              style={{
                fontSize: "clamp(64px, 13vw, 144px)",
                color: "rgba(254, 254, 254, 0.12)",
              }}
            >
              MELIUS
            </span>

            {/* Fill layer — cream color, revealed from bottom to top */}
            <motion.div
              className="absolute inset-0 overflow-hidden"
              initial={{ clipPath: "inset(100% 0 0 0)" }}
              animate={{ clipPath: "inset(0% 0 0 0)" }}
              transition={{
                duration: 1.8,
                ease: [0.76, 0, 0.24, 1],
                delay: 0.3,
              }}
              onAnimationComplete={handleFillComplete}
            >
              <span
                className="block font-display leading-none tracking-[0.12em] text-chalk"
                style={{ fontSize: "clamp(64px, 13vw, 144px)" }}
              >
                MELIUS
              </span>
            </motion.div>
          </div>

          {/* Tagline — fades in as fill completes */}
          <motion.p
            className="absolute bottom-12 text-chalk/50 text-xs tracking-[0.35em] uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 0.8 }}
          >
            we overthink brands so you don&apos;t have to
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
