"use client"

import { useState } from "react"
import AnimatedSection from "./AnimatedSection"
import ProjectCard from "./ProjectCard"
import type { Project } from "@/data/projects"

interface Props {
  projects: Project[]
}

export default function ProjectsGrid({ projects }: Props) {
  // Collect unique categories preserving the order they first appear
  const categories = ["All", ...Array.from(new Set(projects.map(p => p.category)))]
  const [active, setActive] = useState("All")

  const visible = active === "All" ? projects : projects.filter(p => p.category === active)

  return (
    <section className="bg-cream py-16 md:py-20 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        <AnimatedSection>
          <h2
            className="font-display font-bold text-ink uppercase text-center mb-8"
            style={{ fontSize: "clamp(28px, 4vw, 44px)" }}
          >
            THE BRAND WORLDS
          </h2>
        </AnimatedSection>

        {/* Category filter */}
        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`text-[11px] font-bold tracking-[0.12em] uppercase px-5 py-2 transition-colors ${
                active === cat
                  ? "bg-maroon text-chalk"
                  : "border border-ink/20 text-ink/40 hover:border-maroon hover:text-maroon"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {visible.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw" />
          ))}
        </div>
      </div>
    </section>
  )
}
