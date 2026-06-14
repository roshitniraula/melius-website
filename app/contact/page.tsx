import type { Metadata } from "next"
import Image from "next/image"
import ContactForm from "@/components/ContactForm"
import AnimatedSection from "@/components/AnimatedSection"

export const metadata: Metadata = {
  title: "Let's Connect",
  description:
    "Tell us what you're building. We'll tell you if we're the right fit.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Let's Connect — Melius",
    description:
      "Tell us what you're building. We'll tell you if we're the right fit. New York branding studio.",
    images: ["/images/melius_cover.jpeg"],
  },
}

export default function ContactPage() {
  return (
    <main>
      {/* ── PAGE HEADER ──────────────────────────────────────────────────── */}
      <header className="relative pt-16 pb-28 text-center overflow-hidden">
        <Image src="/images/backdrop-design.png" alt="" aria-hidden="true" fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10">
          <p className="text-[13px] font-bold tracking-[0.3em] uppercase text-cream/80 mb-3">
            WORK WITH US
          </p>
          <h1
            className="font-display font-bold text-chalk uppercase leading-[0.95]"
            style={{ fontSize: "clamp(44px, 9vw, 88px)", textShadow: "0 6px 30px rgba(0,0,0,0.45)" }}
          >
            LET&apos;S CONNECT!
          </h1>
        </div>
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full z-10" style={{ height: 64 }}>
          <path d="M0,46 C320,86 1040,6 1440,40 L1440,80 L0,80 Z" fill="#FEFEFE" />
        </svg>
      </header>

      {/* ── FORM + INFO ───────────────────────────────────────────────────── */}
      <section className="bg-chalk py-12 md:py-16 px-6 md:px-10 pb-20 md:pb-28">
        <div className="max-w-5xl mx-auto grid md:grid-cols-[1.1fr_0.9fr] gap-16 items-start">
          {/* Form */}
          <AnimatedSection delay={0.05}>
            <ContactForm />
          </AnimatedSection>

          {/* Info sidebar */}
          <AnimatedSection delay={0.15} className="flex flex-col gap-8 pt-2">
            <div>
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-maroon mb-2">SOCIAL</p>
              <p className="font-display font-bold text-ink text-[22px] uppercase tracking-wide">@melius.branding</p>
              <p className="text-[14px] text-ink/50 mt-1">Instagram · Threads · LinkedIn</p>
            </div>

            <div>
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-maroon mb-2">EMAIL</p>
              <a
                href="mailto:hello@meliusbranding.com"
                className="font-display font-bold text-ink text-[20px] uppercase tracking-wide hover:text-maroon transition-colors"
              >
                hello@meliusbranding.com
              </a>
            </div>

            <div>
              <p className="text-[11px] font-bold tracking-[0.2em] uppercase text-maroon mb-2">BASED IN</p>
              <p className="font-display font-bold text-ink text-[22px] uppercase tracking-wide">NEW YORK CITY</p>
            </div>

            {/* Callout — open, borderless */}
            <div className="border-t border-ink/10 pt-8">
              <p
                className="font-display font-bold text-maroon uppercase leading-snug"
                style={{ fontSize: "clamp(16px, 2vw, 22px)" }}
              >
                CALL OUT WHAT WORKS, FIX WHAT DOESN&apos;T, AND BUILD IN PUBLIC.
              </p>
            </div>

            <p className="text-[12px] text-ink/35 leading-relaxed">
              We read every message and reply within a few days. Not ready yet? Follow the work on Instagram for a sense of what we do.
            </p>
          </AnimatedSection>
        </div>
      </section>
    </main>
  )
}
