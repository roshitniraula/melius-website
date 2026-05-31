"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import ProjectCard from "@/components/ProjectCard"
import AnimatedSection from "@/components/AnimatedSection"
import { projects } from "@/data/projects"

export default function Home() {
  return (
    <main>
      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section className="relative h-screen min-h-[600px] flex items-end overflow-hidden">
        {/* Background: founders with cameras */}
        <Image
          src="/images/melius_backdrop.jpeg"
          alt="Melius founders"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Maroon overlay */}
        <div className="absolute inset-0 bg-maroon/68" />

        {/* Hero content — pinned to bottom-left */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 md:px-12 pb-16 md:pb-24">
          <motion.h1
            className="font-display text-chalk leading-[0.92] tracking-wide mb-6"
            style={{ fontSize: "clamp(52px, 9vw, 110px)" }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
          >
            We overthink<br />
            brands so you<br />
            don&apos;t have to.
          </motion.h1>

          <motion.p
            className="text-chalk/65 text-base md:text-lg max-w-sm leading-relaxed mb-10"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          >
            New York branding studio. Social-first identity, creative direction, and campaigns for brands at the start of something.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
          >
            <Link
              href="/projects"
              className="inline-flex items-center gap-3 bg-chalk text-maroon px-8 py-4 text-xs tracking-[0.2em] uppercase hover:bg-cream transition-colors"
            >
              View Our Work
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 13L13 1M13 1H5.5M13 1V8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 border border-chalk/40 text-chalk px-8 py-4 text-xs tracking-[0.2em] uppercase hover:bg-chalk/10 transition-colors"
            >
              Start a Project
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 right-8 flex flex-col items-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
        >
          <span className="text-chalk/40 text-[10px] tracking-[0.3em] uppercase [writing-mode:vertical-rl]">
            Scroll
          </span>
          <div className="w-px h-12 bg-chalk/15 relative overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 w-full bg-chalk/50"
              style={{ height: "45%" }}
              animate={{ y: ["0%", "230%"] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </section>

      {/* ── SELECTED WORK ───────────────────────────────────────────────────── */}
      <section className="px-6 md:px-12 py-20 md:py-28 max-w-6xl mx-auto">
        <AnimatedSection className="flex items-end justify-between mb-12 md:mb-16">
          <div>
            <p className="text-xs tracking-[0.25em] uppercase text-maroon mb-2">Selected Work</p>
            <h2 className="font-display text-ink" style={{ fontSize: "clamp(32px, 4vw, 52px)" }}>
              Projects
            </h2>
          </div>
          <Link
            href="/projects"
            className="text-xs tracking-[0.2em] uppercase text-ink/50 hover:text-maroon transition-colors hidden md:flex items-center gap-2"
          >
            All projects
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M1 11L11 1M11 1H4.5M11 1V8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </Link>
        </AnimatedSection>

        {/* 2×2 grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>

        <AnimatedSection className="mt-12 text-center md:hidden">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-maroon border-b border-maroon pb-0.5"
          >
            View all projects
          </Link>
        </AnimatedSection>
      </section>

      {/* ── STUDIO BLURB ────────────────────────────────────────────────────── */}
      <section className="bg-maroon px-6 md:px-12 py-20 md:py-28">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 md:gap-24 items-center">
            <AnimatedSection>
              <p className="text-xs tracking-[0.25em] uppercase text-chalk/50 mb-6">The Studio</p>
              <blockquote
                className="font-display text-chalk leading-tight mb-8"
                style={{ fontSize: "clamp(32px, 4vw, 52px)" }}
              >
                "Branding is recognition — the best brands feel familiar before they&apos;re famous."
              </blockquote>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-chalk/60 hover:text-chalk text-xs tracking-[0.2em] uppercase transition-colors"
              >
                About the studio
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                  <path d="M1 11L11 1M11 1H4.5M11 1V8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </Link>
            </AnimatedSection>

            <AnimatedSection delay={0.15}>
              <p className="text-chalk/70 text-base leading-relaxed mb-6">
                Melius is a New York branding studio founded by NYU alumni Nasya Escobar and Sweccha Karn.
                Through visual identity, creative direction, campaign concepts, and social-first storytelling,
                we develop bold brand worlds at the intersection of culture, strategy, and design.
              </p>
              <p className="text-chalk/70 text-base leading-relaxed">
                Social-first isn&apos;t a deliverable here. It&apos;s how we think.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── SOCIAL STRIP ──────────────────────────────────────────────────────── */}
      <section className="px-6 md:px-12 py-12 border-b border-ink/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <AnimatedSection>
            <p className="text-xs tracking-[0.25em] uppercase text-ink/40">Follow the work</p>
          </AnimatedSection>
          <AnimatedSection delay={0.1} className="flex items-center gap-8">
            {[
              { label: "@melius.branding", href: "https://instagram.com/melius.branding", platform: "Instagram" },
              { label: "@melius.branding", href: "https://www.threads.net/@melius.branding", platform: "Threads" },
              { label: "@MELIUS", href: "https://linkedin.com/company/melius-branding", platform: "LinkedIn" },
            ].map(({ label, href, platform }) => (
              <a
                key={platform}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1 group"
              >
                <span className="text-[10px] tracking-[0.2em] uppercase text-ink/30 group-hover:text-maroon transition-colors">
                  {platform}
                </span>
                <span className="text-sm text-ink/70 group-hover:text-maroon transition-colors">
                  {label}
                </span>
              </a>
            ))}
          </AnimatedSection>
        </div>
      </section>
    </main>
  )
}
