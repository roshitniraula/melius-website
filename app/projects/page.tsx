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
      "See what Melius does — visual identity, packaging, campaign, and content for brands built to be remembered.",
    images: ["/images/melius_cover.jpeg"],
  },
}

export default function ProjectsPage() {
  return (
    <main>
      {/* ── PAGE HEADER ──────────────────────────────────────────────────── */}
      <header className="relative pt-16 pb-28 text-center overflow-hidden">
        <Image src="/images/backdrop-design.png" alt="" aria-hidden="true" fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-maroon/85" />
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
        </div>
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full z-10" style={{ height: 64 }}>
          <path d="M0,46 C320,86 1040,6 1440,40 L1440,80 L0,80 Z" fill="#F0E9E1" />
        </svg>
      </header>

      {/* ── PROJECT GRID ─────────────────────────────────────────────────── */}
      <ProjectsGrid projects={projects} />

      {/* ── CTA BAND ─────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-16 md:py-20 px-6 text-center">
        <Image src="/images/backdrop-design.png" alt="" aria-hidden="true" fill className="object-cover scale-125" sizes="100vw" />
        <div className="absolute inset-0 bg-maroon/85" />
        <AnimatedSection className="relative z-10">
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
            CONTACT
          </Link>
        </AnimatedSection>
      </section>
    </main>
  )
}
