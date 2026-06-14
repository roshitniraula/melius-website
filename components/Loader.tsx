"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"

interface LoaderProps {
  onComplete: () => void
}

export default function Loader({ onComplete }: LoaderProps) {
  const [visible, setVisible] = useState(true)

  function handleFillComplete() {
    // Hold the full MELIUS text for 400ms, then slide the screen up.
    // onComplete fires 750ms later (matching the exit transition) so content
    // fades in only after the loader has fully left the viewport.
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
          {/* MELIUS text fill animation */}
          <div className="relative inline-block select-none">
            {/* Ghost layer — faint, sets dimensions */}
            <span
              className="font-display font-bold uppercase text-chalk/10 block"
              style={{ fontSize: "clamp(72px, 18vw, 140px)", letterSpacing: "0.12em" }}
            >
              MELIUS
            </span>

            {/* Fill layer — revealed from bottom to top */}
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
                className="font-display font-bold uppercase text-chalk block"
                style={{ fontSize: "clamp(72px, 18vw, 140px)", letterSpacing: "0.12em" }}
              >
                MELIUS
              </span>
            </motion.div>
          </div>

          {/* Tagline */}
          <motion.p
            className="absolute bottom-12 text-chalk/50 text-[11px] font-bold tracking-[0.35em] uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6, duration: 0.8 }}
          >
            WE OVERTHINK BRANDS SO YOU DON&apos;T HAVE TO
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
