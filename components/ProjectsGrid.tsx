import ProjectCard from "./ProjectCard"
import type { Project } from "@/data/projects"

interface Props {
  projects: Project[]
}

export default function ProjectsGrid({ projects }: Props) {
  return (
    <section className="bg-cream py-12 md:py-16 px-6 md:px-12 lg:px-16">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-center mb-10">
          <span className="text-[10px] font-bold tracking-[0.12em] uppercase px-4 py-1.5 bg-maroon text-chalk">
            All
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} sizes="(max-width: 640px) 50vw, (max-width: 768px) 50vw, 33vw" />
          ))}
        </div>
      </div>
    </section>
  )
}
