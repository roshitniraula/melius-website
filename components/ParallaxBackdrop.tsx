"use client"

import Image from "next/image"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

interface Props {
  src: string
  priority?: boolean
  /** Preserves any existing static crop (e.g. the old `scale-125` art direction) as the resting scale. */
  baseScale?: number
}

export default function ParallaxBackdrop({ src, priority = true, baseScale = 1 }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const scale = useTransform(scrollYProgress, [0, 1], [baseScale, prefersReduced ? baseScale : baseScale * 1.12])

  return (
    <motion.div ref={ref} style={{ scale }} className="absolute inset-0">
      <Image src={src} alt="" aria-hidden="true" fill priority={priority} className="object-cover" sizes="100vw" />
    </motion.div>
  )
}
