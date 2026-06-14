import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import AnimatedSection from "@/components/AnimatedSection"
import GallerySection from "@/components/GallerySection"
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
    alternates: { canonical: `/projects/${slug}` },
    openGraph: project.coverImage
      ? {
          title: `${project.title} — Melius`,
          description: project.description,
          images: [project.coverImage],
        }
      : undefined,
  }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  const { prev, next } = getAdjacentProjects(slug)

  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    creator: {
      "@type": "Organization",
      "@id": "https://meliusbranding.com/#organization",
      name: "Melius",
    },
    dateCreated: project.year,
    keywords: project.tags.join(", "),
    ...(project.coverImage && { image: `https://meliusbranding.com${project.coverImage}` }),
    url: `https://meliusbranding.com/projects/${project.slug}`,
  }

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }}
      />
      {/* ── PROJECT HEADER ────────────────────────────────────────────────── */}
      <header className="relative pt-16 pb-28 text-center overflow-hidden">
        <Image src="/images/backdrop-design.png" alt="" aria-hidden="true" fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10">
          <p className="text-[12px] font-bold tracking-[0.25em] uppercase text-cream/70 mb-3">
            {project.category.toUpperCase()}
          </p>
          <h1
            className="font-display font-bold text-chalk uppercase leading-[0.95] px-6"
            style={{ fontSize: "clamp(40px, 7vw, 88px)", textShadow: "0 6px 30px rgba(0,0,0,0.45)" }}
          >
            {project.title.toUpperCase()}
          </h1>
          <p className="mt-4 text-chalk/70 text-[16px] px-6">{project.tagline}</p>
        </div>
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full z-10" style={{ height: 64 }}>
          <path d="M0,46 C320,86 1040,6 1440,40 L1440,80 L0,80 Z" fill="#FEFEFE" />
        </svg>
      </header>

      {/* Back link */}
      <div className="bg-chalk px-6 md:px-10 pt-8">
        <div className="max-w-6xl mx-auto">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.15em] uppercase text-ink/40 hover:text-maroon transition-colors"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M11 1L1 11M1 11H8.5M1 11V3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            All Projects
          </Link>
        </div>
      </div>

      {/* ── COVER IMAGE ──────────────────────────────────────────────────────── */}
      <section className="bg-chalk px-6 md:px-10 py-8">
        <div className="max-w-6xl mx-auto">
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
                  priority
                  className="object-contain"
                  sizes="(max-width: 1200px) 100vw, 1200px"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                  <span
                    className="font-display font-bold text-white/25 uppercase tracking-wider text-center px-6"
                    style={{ fontSize: "clamp(28px, 5vw, 64px)" }}
                  >
                    {project.title.toUpperCase()}
                  </span>
                  <span className="text-white/15 text-[11px] tracking-[0.25em] uppercase font-bold">
                    Images coming soon
                  </span>
                </div>
              )}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── PROJECT BODY ─────────────────────────────────────────────────────── */}
      <section className="bg-chalk px-6 md:px-10 pb-16 md:pb-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 md:gap-20">
          <AnimatedSection>
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-maroon mb-4">THE WORK</p>
            <p className="text-[16px] text-ink/75 leading-relaxed">{project.overview}</p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-8">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="border-[1.5px] border-maroon text-maroon text-[11px] font-bold tracking-[0.06em] uppercase px-4 py-1.5 rounded-full"
                >
                  {tag}
                </span>
              ))}
              <span className="border-[1.5px] border-ink/20 text-ink/40 text-[11px] font-bold tracking-[0.06em] uppercase px-4 py-1.5 rounded-full">
                {project.year}
              </span>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.12}>
            <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-maroon mb-4">AT A GLANCE</p>
            <dl className="space-y-4">
              {[
                { label: "Studio", value: "Melius" },
                { label: "Category", value: project.category },
                { label: "Year", value: project.year },
                { label: "Deliverables", value: project.tags.join(", ") },
              ].map(({ label, value }) => (
                <div key={label} className="border-t border-ink/10 pt-4">
                  <dt className="text-[11px] font-bold tracking-[0.15em] uppercase text-ink/40 mb-1">{label}</dt>
                  <dd className="text-[14px] text-ink font-bold uppercase">{value}</dd>
                </div>
              ))}
            </dl>

            {project.instagramUrl && (
              <a
                href={project.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-3 bg-maroon text-chalk font-bold tracking-[0.06em] uppercase text-[13px] px-7 py-3.5 hover:bg-ink transition-colors"
              >
                VIEW ON INSTAGRAM →
              </a>
            )}
          </AnimatedSection>
        </div>
      </section>

      {/* ── CAMPAIGN VIDEO ───────────────────────────────────────────────────── */}
      {project.video && (
        <section className="bg-chalk px-6 md:px-10 py-10 md:py-14">
          <div className="max-w-sm mx-auto">
            <AnimatedSection>
              <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-maroon mb-5">Campaign Reel</p>
              <div className="relative rounded-xl overflow-hidden bg-ink shadow-xl">
                <video
                  controls
                  preload="metadata"
                  playsInline
                  poster={project.coverImage}
                  className="w-full block"
                  style={{ aspectRatio: "9/16", objectFit: "cover", background: project.coverColor }}
                >
                  <source src={project.video} type="video/mp4" />
                </video>
              </div>
            </AnimatedSection>
          </div>
        </section>
      )}

      {/* ── IMAGE GALLERY ─────────────────────────────────────────────────────── */}
      <GallerySection
        images={project.images}
        title={project.title}
        coverColor={project.coverColor}
      />

      {/* ── NEXT / PREV ──────────────────────────────────────────────────────── */}
      <section className="border-t border-ink/10 bg-chalk">
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-ink/10">
          {prev ? (
            <Link
              href={`/projects/${prev.slug}`}
              className="group px-6 md:px-12 py-10 flex flex-col gap-2 hover:bg-cream transition-colors"
            >
              <span className="text-[11px] font-bold tracking-[0.15em] uppercase text-ink/30 group-hover:text-maroon transition-colors">
                ← Previous
              </span>
              <span className="font-display font-bold text-[22px] text-ink uppercase group-hover:text-maroon transition-colors">
                {prev.title.toUpperCase()}
              </span>
              <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-ink/40">{prev.category}</span>
            </Link>
          ) : (
            <div />
          )}

          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              className="group px-6 md:px-12 py-10 flex flex-col gap-2 items-end text-right hover:bg-cream transition-colors"
            >
              <span className="text-[11px] font-bold tracking-[0.15em] uppercase text-ink/30 group-hover:text-maroon transition-colors">
                Next →
              </span>
              <span className="font-display font-bold text-[22px] text-ink uppercase group-hover:text-maroon transition-colors">
                {next.title.toUpperCase()}
              </span>
              <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-ink/40">{next.category}</span>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </section>
    </main>
  )
}
