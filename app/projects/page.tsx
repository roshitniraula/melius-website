import type { Metadata } from "next"
import Link from "next/link"
import AnimatedSection from "@/components/AnimatedSection"
import ProjectsGrid from "@/components/ProjectsGrid"
import ParallaxBackdrop from "@/components/ParallaxBackdrop"
import { projects } from "@/data/projects"


export const metadata: Metadata = {
  title: "Projects",
  description:
    "Melius Makes — original brand concepts, hypothetical rebrands, and packaging mockups. The work that shows clients exactly what working with Melius looks like.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Melius Makes — Projects",
    description:
      "See what Melius does — visual identity, packaging, campaign, and content for brands built to be remembered.",
    images: ["/images/melius_cover.jpeg"],
  },
}

export default function ProjectsPage() {
  return (
    <main>
      {/* ── PAGE HEADER ──────────────────────────────────────────────────── */}
      <header className="relative pt-16 pb-20 text-center overflow-hidden">
        <ParallaxBackdrop src="/images/backdrop-design.png" />
        <div className="absolute inset-0 bg-maroon/85" />
        <div className="relative z-10">
          <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-cream/80 mb-3">
            MELIUS MAKES
          </p>
          <h1
            className="font-display font-bold text-chalk uppercase leading-[0.95]"
            style={{ fontSize: "clamp(32px, 6vw, 56px)", textShadow: "0 6px 30px rgba(0,0,0,0.45)" }}
          >
            PROJECTS
          </h1>
        </div>
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full z-10" style={{ height: 64 }}>
          <path d="M0,46 C320,86 1040,6 1440,40 L1440,80 L0,80 Z" fill="#F0E9E1" />
        </svg>
      </header>

      {/* ── PROJECT GRID ─────────────────────────────────────────────────── */}
      <ProjectsGrid projects={projects} />

      {/* ── CTA BAND ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-12 md:py-16 px-6 text-center">
        <ParallaxBackdrop src="/images/backdrop-design.png" priority={false} baseScale={1.25} />
        <div className="absolute inset-0 bg-maroon/85" />
        <AnimatedSection className="relative z-10">
          <p
            className="font-display font-bold text-chalk uppercase mx-auto max-w-3xl leading-tight"
            style={{ fontSize: "clamp(20px, 3vw, 32px)" }}
          >
            YOUR BRAND COULD BE NEXT
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 mt-6 bg-cream text-maroon font-bold tracking-[0.06em] uppercase text-[13px] px-8 py-3.5 hover:bg-chalk transition-colors"
          >
            CONTACT
          </Link>
        </AnimatedSection>
      </section>
    </main>
  )
}
