import type { Metadata } from "next"
import Link from "next/link"
import AnimatedSection from "@/components/AnimatedSection"

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Takes, makes, and perspectives on branding, culture, and creativity — from the Melius studio.",
}

export default function JournalPage() {
  return (
    <main className="pt-16">
      {/* Page header */}
      <section className="px-6 md:px-12 py-16 md:py-24 max-w-6xl mx-auto border-b border-ink/10">
        <AnimatedSection>
          <p className="text-xs tracking-[0.25em] uppercase text-maroon mb-4">Perspective</p>
          <h1
            className="font-display text-ink leading-none"
            style={{ fontSize: "clamp(52px, 7vw, 96px)" }}
          >
            Journal
          </h1>
        </AnimatedSection>

        <AnimatedSection delay={0.1} className="mt-6 max-w-md">
          <p className="text-ink/55 text-base leading-relaxed">
            Takes, makes, and perspectives on branding, culture, and creativity.
            A running record of how we think.
          </p>
        </AnimatedSection>
      </section>

      {/* Coming soon placeholder */}
      <section className="px-6 md:px-12 py-24 md:py-36 max-w-6xl mx-auto">
        <AnimatedSection className="text-center max-w-lg mx-auto">
          {/* Decorative element */}
          <div className="w-px h-16 bg-maroon/30 mx-auto mb-10" />

          <p className="font-display text-maroon mb-4" style={{ fontSize: "clamp(28px, 3vw, 40px)" }}>
            Coming soon.
          </p>
          <p className="text-ink/50 text-sm leading-relaxed mb-10">
            We&apos;re putting our thoughts in order. Check back soon for brand analysis,
            culture commentary, and creative process — the kind of content that earns
            its place in the feed.
          </p>

          {/* Follow us while you wait */}
          <div className="flex items-center justify-center gap-6 text-xs tracking-[0.2em] uppercase">
            <a
              href="https://www.threads.net/@melius.branding"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-maroon hover:text-ink transition-colors"
            >
              Follow on Threads
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M1 9L9 1M9 1H4M9 1V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </a>
            <span className="text-ink/20">|</span>
            <a
              href="https://linkedin.com/company/melius-branding"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-maroon hover:text-ink transition-colors"
            >
              Follow on LinkedIn
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M1 9L9 1M9 1H4M9 1V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </a>
          </div>

          <div className="w-px h-16 bg-maroon/30 mx-auto mt-10" />
        </AnimatedSection>

        {/* Placeholder article cards — to be replaced with real posts */}
        <div className="grid md:grid-cols-3 gap-8 mt-20 opacity-25 pointer-events-none">
          {[
            {
              tag: "Brand Strategy",
              title: "Why your startup's brand should be built for Reels first",
              date: "Coming soon",
            },
            {
              tag: "Culture",
              title: "What Gen Z actually wants from a brand (it's not what you think)",
              date: "Coming soon",
            },
            {
              tag: "Process",
              title: "The 3-word test: how we know a brand is working",
              date: "Coming soon",
            },
          ].map((post) => (
            <div key={post.title} className="border-t border-ink/20 pt-6">
              <p className="text-xs tracking-[0.2em] uppercase text-maroon mb-3">{post.tag}</p>
              <h3 className="font-display text-xl text-ink leading-snug mb-4">{post.title}</h3>
              <p className="text-xs tracking-[0.15em] uppercase text-ink/30">{post.date}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
