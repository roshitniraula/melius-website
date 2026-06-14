"use client"

import Link from "next/link"
import Image from "next/image"
import { motion, useReducedMotion } from "framer-motion"
import type { Project } from "@/data/projects"

interface Props {
  project: Project
  index?: number
  large?: boolean
  sizes?: string
}

export default function ProjectCard({ project, index = 0, large = false, sizes = "(max-width: 768px) 100vw, 50vw" }: Props) {
  const prefersReduced = useReducedMotion()
  return (
    <motion.div
      initial={{ opacity: 0, y: prefersReduced ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: prefersReduced ? 0.15 : 0.65, delay: prefersReduced ? 0 : index * 0.08 }}
    >
      <Link href={`/projects/${project.slug}`} className="group block">
        {/* Image / Placeholder */}
        <div
          className={`relative overflow-hidden mb-5 ${large ? "aspect-[16/10]" : "aspect-[4/3]"}`}
          style={{ backgroundColor: project.coverColor }}
        >
          {project.coverImage ? (
            <Image
              src={project.coverImage}
              alt={project.title}
              fill
              className="object-contain transition-transform duration-700 group-hover:scale-105"
              sizes={sizes}
            />
          ) : (
            /* Placeholder until real images are added */
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-display text-white/20 tracking-wider text-center px-4"
                style={{ fontSize: "clamp(20px, 3vw, 36px)" }}>
                {project.title}
              </span>
            </div>
          )}

          {/* Hover tint */}
          <div className="absolute inset-0 bg-maroon/0 group-hover:bg-maroon/15 transition-colors duration-400" />

          {/* Arrow indicator */}
          <div className="absolute bottom-4 right-4 w-9 h-9 bg-chalk rounded-full flex items-center justify-center opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path d="M1 12L12 1M12 1H4.5M12 1V8.5" stroke="#5E0D1C" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>

          {/* Category tag */}
          <div className="absolute top-4 left-4 bg-chalk/90 backdrop-blur-sm px-3 py-1">
            <span className="text-ink text-xs tracking-[0.15em] uppercase">{project.category}</span>
          </div>
        </div>

        {/* Info */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display font-bold text-ink uppercase group-hover:text-maroon transition-colors"
              style={{ fontSize: large ? "clamp(22px, 2.5vw, 30px)" : "clamp(18px, 2vw, 24px)" }}>
              {project.title}
            </h3>
            <p className="text-ink/50 text-xs tracking-[0.15em] uppercase mt-1">{project.tagline}</p>
          </div>
          <span className="text-ink/30 text-sm shrink-0 mt-0.5">{project.year}</span>
        </div>
      </Link>
    </motion.div>
  )
}
