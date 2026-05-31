import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import AnimatedSection from "@/components/AnimatedSection"
import { projects, getProject, getAdjacentProjects } from "@/data/projects"

interface Props {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return {}
  return {
    title: project.title,
    description: project.description,
  }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  const { prev, next } = getAdjacentProjects(slug)

  return (
    <main className="pt-16">
      {/* ── PROJECT HEADER ────────────────────────────────────────────────── */}
      <section className="px-6 md:px-12 py-16 md:py-24 max-w-6xl mx-auto">
        <AnimatedSection>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-ink/40 hover:text-maroon text-xs tracking-[0.2em] uppercase transition-colors mb-10"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M11 1L1 11M1 11H8.5M1 11V3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            All Projects
          </Link>

          <p className="text-xs tracking-[0.25em] uppercase text-maroon mb-4">{project.category}</p>
          <h1
            className="font-display text-ink leading-none mb-4"
            style={{ fontSize: "clamp(48px, 7vw, 88px)" }}
          >
            {project.title}
          </h1>
          <p className="text-ink/50 text-lg max-w-xl leading-relaxed">{project.tagline}</p>
        </AnimatedSection>

        {/* Tags */}
        <AnimatedSection delay={0.1} className="flex flex-wrap gap-2 mt-8">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="border border-ink/15 text-ink/50 px-3 py-1 text-xs tracking-[0.15em] uppercase"
            >
              {tag}
            </span>
          ))}
          <span className="border border-ink/15 text-ink/50 px-3 py-1 text-xs tracking-[0.15em] uppercase">
            {project.year}
          </span>
        </AnimatedSection>
      </section>

      {/* ── COVER IMAGE ──────────────────────────────────────────────────────── */}
      <section className="px-6 md:px-12 max-w-6xl mx-auto mb-16 md:mb-20">
        <AnimatedSection>
          <div
            className="relative aspect-[16/9] w-full overflow-hidden"
            style={{ backgroundColor: project.coverColor }}
          >
            {project.coverImage ? (
              <Image
                src={project.coverImage}
                alt={project.title}
                fill
                className="object-cover"
                sizes="(max-width: 1200px) 100vw, 1200px"
                priority
              />
            ) : (
              /* Placeholder — replace once project images are available */
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <span
                  className="font-display text-white/25 tracking-wider text-center px-6"
                  style={{ fontSize: "clamp(28px, 5vw, 64px)" }}
                >
                  {project.title}
                </span>
                <span className="text-white/15 text-xs tracking-[0.25em] uppercase">
                  Images coming soon
                </span>
              </div>
            )}
          </div>
        </AnimatedSection>
      </section>

      {/* ── PROJECT BODY ─────────────────────────────────────────────────────── */}
      <section className="px-6 md:px-12 max-w-6xl mx-auto mb-20 md:mb-28">
        <div className="grid md:grid-cols-2 gap-12 md:gap-24">
          <AnimatedSection>
            <p className="text-xs tracking-[0.25em] uppercase text-maroon mb-6">The Work</p>
            <p className="text-ink/80 text-base leading-relaxed">{project.overview}</p>
          </AnimatedSection>

          <AnimatedSection delay={0.12}>
            <p className="text-xs tracking-[0.25em] uppercase text-maroon mb-6">At a Glance</p>
            <dl className="space-y-5">
              {[
                { label: "Studio", value: "Melius" },
                { label: "Category", value: project.category },
                { label: "Year", value: project.year },
                {
                  label: "Deliverables",
                  value: project.tags.join(", "),
                },
              ].map(({ label, value }) => (
                <div key={label} className="border-t border-ink/10 pt-4">
                  <dt className="text-xs tracking-[0.2em] uppercase text-ink/40 mb-1">{label}</dt>
                  <dd className="text-ink text-sm">{value}</dd>
                </div>
              ))}
            </dl>

            {/* Instagram CTA */}
            <a
              href={project.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-3 bg-maroon text-chalk px-6 py-3 text-xs tracking-[0.2em] uppercase hover:bg-ink transition-colors"
            >
              View on Instagram
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M1 11L11 1M11 1H4.5M11 1V8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </a>
          </AnimatedSection>
        </div>
      </section>

      {/* ── IMAGE GALLERY ─────────────────────────────────────────────────────── */}
      {project.images.length > 0 && (
        <section className="px-6 md:px-12 max-w-6xl mx-auto mb-20 md:mb-28">
          <AnimatedSection className="mb-8">
            <p className="text-xs tracking-[0.25em] uppercase text-maroon">Gallery</p>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.images.map((img, i) => (
              <AnimatedSection key={img} delay={i * 0.08}>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={img}
                    alt={`${project.title} — image ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              </AnimatedSection>
            ))}
          </div>
        </section>
      )}

      {/* ── NEXT / PREV ──────────────────────────────────────────────────────── */}
      <section className="border-t border-ink/10">
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-ink/10">
          {prev ? (
            <Link
              href={`/projects/${prev.slug}`}
              className="group px-6 md:px-12 py-10 flex flex-col gap-2 hover:bg-cream/50 transition-colors"
            >
              <span className="text-xs tracking-[0.2em] uppercase text-ink/30 group-hover:text-maroon transition-colors">
                ← Previous
              </span>
              <span className="font-display text-2xl text-ink group-hover:text-maroon transition-colors">
                {prev.title}
              </span>
              <span className="text-xs text-ink/40 tracking-[0.15em] uppercase">{prev.category}</span>
            </Link>
          ) : (
            <div />
          )}

          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              className="group px-6 md:px-12 py-10 flex flex-col gap-2 items-end text-right hover:bg-cream/50 transition-colors"
            >
              <span className="text-xs tracking-[0.2em] uppercase text-ink/30 group-hover:text-maroon transition-colors">
                Next →
              </span>
              <span className="font-display text-2xl text-ink group-hover:text-maroon transition-colors">
                {next.title}
              </span>
              <span className="text-xs text-ink/40 tracking-[0.15em] uppercase">{next.category}</span>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </section>
    </main>
  )
}
