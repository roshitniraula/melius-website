import type { Metadata } from "next"
import ProjectCard from "@/components/ProjectCard"
import AnimatedSection from "@/components/AnimatedSection"
import { projects } from "@/data/projects"

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Visual identity, campaign concepts, creative direction, and social-first storytelling — work from the Melius studio.",
}

export default function ProjectsPage() {
  return (
    <main className="pt-16">
      {/* Page header */}
      <section className="px-6 md:px-12 py-16 md:py-24 max-w-6xl mx-auto border-b border-ink/10">
        <AnimatedSection>
          <p className="text-xs tracking-[0.25em] uppercase text-maroon mb-4">Our Work</p>
          <h1
            className="font-display text-ink leading-none"
            style={{ fontSize: "clamp(52px, 7vw, 96px)" }}
          >
            Projects
          </h1>
        </AnimatedSection>

        <AnimatedSection delay={0.12} className="mt-6 max-w-lg">
          <p className="text-ink/60 text-base leading-relaxed">
            Brand concepts, visual identities, campaigns, and social-first storytelling — each one
            designed to feel clear, immediate, and distinct before it&apos;s explained.
          </p>
        </AnimatedSection>
      </section>

      {/* Projects grid */}
      <section className="px-6 md:px-12 py-16 md:py-20 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>

        {/* Placeholder message for when more work is added */}
        <AnimatedSection delay={0.2} className="mt-20 pt-12 border-t border-ink/10 text-center">
          <p className="text-ink/30 text-xs tracking-[0.25em] uppercase">
            More work coming soon
          </p>
        </AnimatedSection>
      </section>
    </main>
  )
}
