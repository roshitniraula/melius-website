import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import AnimatedSection from "@/components/AnimatedSection"
import ProjectsGrid from "@/components/ProjectsGrid"
import { projects } from "@/data/projects"

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Melius Makes — original brand concepts, hypothetical rebrands, and packaging mockups. The work that shows clients exactly what working with Melius looks like.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Melius Makes — Projects",
    description:
      "Original brand concepts built end to end — identity, packaging, campaign, and content. See what Melius does.",
    images: ["/images/campaigns/Colombian Green/0002D09D-BDA2-4937-8EAD-FC2ED32120EA.png"],
  },
}

// Feature the first project that has a cover image so the hero slot is never empty.
// Falls back to projects[0] if no images exist yet (shouldn't happen post-launch).
const featured = projects.find((p) => p.coverImage) ?? projects[0]
const grid = projects.filter((p) => p.slug !== featured.slug)

export default function ProjectsPage() {
  return (
    <main>
      {/* ── PAGE HEADER ──────────────────────────────────────────────────── */}
      <header className="relative pt-16 pb-28 text-center overflow-hidden">
        <Image src="/images/backdrop-design.png" alt="" aria-hidden="true" fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10">
          <p className="text-[13px] font-bold tracking-[0.3em] uppercase text-cream/80 mb-3">
            MELIUS MAKES
          </p>
          <h1
            className="font-display font-bold text-chalk uppercase leading-[0.95]"
            style={{ fontSize: "clamp(44px, 9vw, 88px)", textShadow: "0 6px 30px rgba(0,0,0,0.45)" }}
          >
            PROJECTS
          </h1>
          <p className="mt-5 mx-auto max-w-lg text-chalk/80 leading-relaxed text-[16px] px-6">
            Original brand concepts built end to end — identity, packaging, campaign, and content.
          </p>
        </div>
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full z-10" style={{ height: 64 }}>
          <path d="M0,46 C320,86 1040,6 1440,40 L1440,80 L0,80 Z" fill="#FEFEFE" />
        </svg>
      </header>

      {/* ── FEATURED PROJECT ─────────────────────────────────────────────── */}
      <section className="bg-chalk py-12 md:py-16 px-6 md:px-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          <AnimatedSection>
            <Link href={`/projects/${featured.slug}`} className="group block">
              <div
                className="relative aspect-[4/5] overflow-hidden"
                style={{ backgroundColor: featured.coverColor }}
              >
                {featured.coverImage && (
                  <Image
                    src={featured.coverImage}
                    alt={featured.title}
                    fill
                    className="object-contain transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                )}
              </div>
            </Link>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <p className="text-[12px] font-bold tracking-[0.25em] uppercase text-maroon mb-2">
              FEATURED · {featured.category.toUpperCase()}
            </p>
            <h2
              className="font-display font-bold text-ink uppercase leading-none mb-5"
              style={{ fontSize: "clamp(32px, 5vw, 54px)" }}
            >
              {featured.title.toUpperCase()}
            </h2>
            <p className="text-[16px] leading-relaxed text-ink/70 max-w-md mb-6">
              {featured.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-8">
              {featured.tags.map((tag) => (
                <span
                  key={tag}
                  className="border-[1.5px] border-maroon text-maroon text-[11px] font-bold tracking-[0.06em] uppercase px-4 py-1.5 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
            <Link
              href={`/projects/${featured.slug}`}
              className="inline-block bg-maroon text-chalk font-bold tracking-[0.06em] uppercase text-[13px] px-8 py-3.5 hover:bg-ink transition-colors"
            >
              VIEW PROJECT →
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ── PROJECT GRID ─────────────────────────────────────────────────── */}
      <ProjectsGrid projects={grid} />

      {/* ── CTA BAND ─────────────────────────────────────────────────────── */}
      <section
        className="py-16 md:py-20 px-6 text-center"
        style={{
          backgroundColor: "#5E0D1C",
          backgroundImage:
            "radial-gradient(circle at 20% 30%,rgba(255,230,225,0.07),transparent 45%)," +
            "radial-gradient(circle at 85% 75%,rgba(0,0,0,0.55),transparent 55%)," +
            "repeating-radial-gradient(circle at 50% 50%,rgba(0,0,0,0.10) 0,rgba(0,0,0,0.10) 2px,transparent 2px,transparent 6px)",
        }}
      >
        <AnimatedSection>
          <p
            className="font-display font-bold text-chalk uppercase mx-auto max-w-3xl leading-tight"
            style={{ fontSize: "clamp(24px, 4vw, 42px)" }}
          >
            YOUR BRAND COULD BE NEXT
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 mt-8 bg-cream text-maroon font-bold tracking-[0.06em] uppercase text-[14px] px-10 py-4 hover:bg-chalk transition-colors"
          >
            LET&apos;S CONNECT!
          </Link>
        </AnimatedSection>
      </section>
    </main>
  )
}
