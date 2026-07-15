"use client"

import Link from "next/link"
import Image from "next/image"
import { motion, useMotionValue, useReducedMotion } from "framer-motion"
import type { Project } from "@/data/projects"

interface Props {
  project: Project
  index?: number
  large?: boolean
  sizes?: string
}

export default function ProjectCard({ project, index = 0, large = false, sizes = "(max-width: 768px) 100vw, 50vw" }: Props) {
  const prefersReduced = useReducedMotion()
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: prefersReduced ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: prefersReduced ? 0.15 : 0.65, delay: prefersReduced ? 0 : index * 0.08 }}
    >
      <Link href={`/projects/${project.slug}`} className="group block transition-transform duration-300 hover:-translate-y-1">
        {/* Image / Placeholder */}
        <div
          onMouseMove={handleMouseMove}
          className={`relative overflow-hidden mb-5 md:cursor-none ${large ? "aspect-[3/4]" : "aspect-[3/4]"} transition-shadow duration-300 group-hover:shadow-xl`}
          style={{ backgroundColor: project.coverColor }}
        >
          {project.badge && (
            <div className="absolute top-3 left-3 z-10 bg-maroon text-chalk px-2.5 py-1">
              <span className="text-[10px] font-bold tracking-[0.12em] uppercase">{project.badge}</span>
            </div>
          )}
          {project.coverImage ? (
            <Image
              src={project.coverImage}
              alt={project.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes={sizes}
            />
          ) : (
            /* Placeholder until real images are added */
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-display text-white/20 tracking-wider text-center px-4"
                style={{ fontSize: "clamp(16px, 2.2vw, 28px)" }}>
                {project.title}
              </span>
            </div>
          )}

          {/* Hover tint */}
          <div className="absolute inset-0 bg-maroon/0 group-hover:bg-maroon/15 transition-colors duration-400" />

          {/* Cursor-follow VIEW label — desktop hover only */}
          <motion.div
            className="hidden md:flex absolute top-0 left-0 items-center justify-center pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            style={{ x: mouseX, y: mouseY, translateX: "-50%", translateY: "-50%" }}
          >
            <span className="bg-chalk text-maroon text-[10px] font-bold tracking-[0.15em] uppercase px-3 py-1.5 rounded-full whitespace-nowrap">
              [ VIEW ]
            </span>
          </motion.div>
        </div>

        {/* Info */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display font-bold text-ink uppercase group-hover:text-maroon transition-colors"
              style={{ fontSize: large ? "clamp(20px, 2.2vw, 26px)" : "clamp(15px, 1.6vw, 19px)" }}>
              {project.title}
            </h3>
            <p className="text-ink/50 text-[11px] tracking-[0.12em] uppercase mt-1">{project.tagline}</p>
          </div>
          <span className="text-ink/30 text-xs shrink-0 mt-0.5">{project.year}</span>
        </div>
      </Link>
    </motion.div>
  )
}
