import type { Metadata } from "next"
import ContactForm from "@/components/ContactForm"
import AnimatedSection from "@/components/AnimatedSection"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Tell us what you're building. We'll tell you if we're the right fit.",
}

export default function ContactPage() {
  return (
    <main className="pt-16">
      {/* Page header */}
      <section className="px-6 md:px-12 py-16 md:py-24 max-w-6xl mx-auto">
        <AnimatedSection>
          <p className="text-xs tracking-[0.25em] uppercase text-maroon mb-4">Get in touch</p>
          <h1
            className="font-display text-ink leading-none mb-6"
            style={{ fontSize: "clamp(48px, 7vw, 88px)" }}
          >
            Let&apos;s talk.
          </h1>
          <p className="text-ink/55 text-lg max-w-md leading-relaxed">
            Tell us what you&apos;re building. We&apos;ll tell you if we&apos;re the right fit.
          </p>
        </AnimatedSection>
      </section>

      {/* Form + Info */}
      <section className="px-6 md:px-12 pb-20 md:pb-28 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-[2fr_1fr] gap-16 md:gap-24">
          {/* Form */}
          <AnimatedSection delay={0.05}>
            <ContactForm />
          </AnimatedSection>

          {/* Contact info sidebar */}
          <AnimatedSection delay={0.15} className="flex flex-col gap-10">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-ink/40 mb-3">Email</p>
              <a
                href="mailto:contact@melius.com"
                className="text-ink hover:text-maroon transition-colors text-sm"
              >
                contact@melius.com
              </a>
            </div>

            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-ink/40 mb-3">Based in</p>
              <p className="text-ink text-sm">New York City</p>
            </div>

            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-ink/40 mb-4">Follow</p>
              <div className="flex flex-col gap-3">
                {[
                  { platform: "Instagram", handle: "@melius.branding", href: "https://instagram.com/melius.branding" },
                  { platform: "Threads", handle: "@melius.branding", href: "https://www.threads.net/@melius.branding" },
                  { platform: "LinkedIn", handle: "@MELIUS", href: "https://linkedin.com/company/melius-branding" },
                ].map(({ platform, handle, href }) => (
                  <a
                    key={platform}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between group"
                  >
                    <span className="text-xs tracking-[0.15em] uppercase text-ink/40 group-hover:text-maroon transition-colors">
                      {platform}
                    </span>
                    <span className="text-sm text-ink/70 group-hover:text-maroon transition-colors">
                      {handle}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div className="border-t border-ink/10 pt-8">
              <p className="text-ink/40 text-xs leading-relaxed">
                We read every message and reply within a few days.
                Not ready to reach out yet? Follow the work on Instagram for a sense of what we do.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </main>
  )
}
