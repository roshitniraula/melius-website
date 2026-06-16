import type { Metadata } from "next"
import Image from "next/image"
import AnimatedSection from "@/components/AnimatedSection"

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Melius is a New York branding studio founded by NYU alumni Nasya Escobar and Swechha Karn. Social-first branding built at the intersection of culture, strategy, and design.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Melius — Social-First Branding Studio, New York",
    description:
      "Founded by two NYU alumni. We build brands that feel clear, immediate, and distinct before they're explained. Visual identity, creative direction, and campaign concepts.",
    images: ["/images/Melius_branding.jpeg"],
  },
}


export default function AboutPage() {
  return (
    <main>
      {/* ── PAGE HEADER ──────────────────────────────────────────────────── */}
      <header className="relative pt-16 pb-28 text-center overflow-hidden">
        <Image src="/images/backdrop-design.png" alt="" aria-hidden="true" fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10">
          <p className="text-[13px] font-bold tracking-[0.3em] uppercase text-cream/80 mb-3">
            ABOUT MELIUS
          </p>
          <h1
            className="font-display font-bold text-chalk uppercase leading-[0.95]"
            style={{ fontSize: "clamp(44px, 9vw, 88px)", textShadow: "0 6px 30px rgba(0,0,0,0.45)" }}
          >
            CREATED TO CREATE
          </h1>
        </div>
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full z-10" style={{ height: 64 }}>
          <path d="M0,46 C320,86 1040,6 1440,40 L1440,80 L0,80 Z" fill="#FEFEFE" />
        </svg>
      </header>

      {/* ── STORY ────────────────────────────────────────────────────────── */}
      <section className="bg-chalk py-14 md:py-20 px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <h2
              className="font-display font-bold text-ink uppercase leading-none mb-6"
              style={{ fontSize: "clamp(28px, 4vw, 44px)" }}
            >
              BRANDING IS RECOGNITION
            </h2>
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <p className="text-[16px] leading-relaxed text-ink/75">
                Melius is a social-first branding studio built on the belief that branding is recognition. We create brands that feel clear, immediate, and distinct before they are explained.
              </p>
              <p className="text-[16px] leading-relaxed text-ink/75">
                We started with a simple belief: the strongest brands aren&apos;t always the loudest. They&apos;re the ones people remember. The logo on a package, the color of a storefront, the campaign people keep sharing weeks later.
              </p>
              <p className="text-[16px] leading-relaxed text-ink/75">
                Today, Melius combines strategy, content, and creative thinking to help brands build recognition. Along the way, we create original concepts, analyze the brands shaping culture, and explore what makes people pay attention in the first place.
              </p>
            </div>
          </AnimatedSection>

        </div>
      </section>

      {/* ── TWO PHASES ───────────────────────────────────────────────────── */}
      <section className="bg-chalk py-16 md:py-20 px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <h2
              className="font-display font-bold text-ink uppercase text-center mb-12"
              style={{ fontSize: "clamp(28px, 4vw, 44px)" }}
            >
              HOW MELIUS GROWS
            </h2>
          </AnimatedSection>
          <div className="grid md:grid-cols-2 gap-0 divide-y md:divide-y-0 md:divide-x divide-ink/10">
            <AnimatedSection delay={0} className="py-10 md:py-0 md:pr-14">
              <span
                className="font-display font-bold leading-none text-ink/10"
                style={{ fontSize: 72 }}
              >
                01
              </span>
              <p className="font-bold text-[15px] tracking-[0.08em] uppercase text-maroon mt-2 mb-3">CREATIVE PLATFORM</p>
              <p className="text-[15px] leading-relaxed text-ink/60">
                A mentorship-driven creative platform focused on training undergraduate talent through hands-on work. Students analyze brands, break down what works and what doesn&apos;t, and learn to communicate ideas clearly while developing content creation skills through structured mentorship.
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.1} className="py-10 md:py-0 md:pl-14">
              <span
                className="font-display font-bold leading-none text-maroon/20"
                style={{ fontSize: 72 }}
              >
                02
              </span>
              <p className="font-bold text-[15px] tracking-[0.08em] uppercase text-maroon mt-2 mb-3">BRANDING AGENCY</p>
              <p className="text-[15px] leading-relaxed text-ink/60">
                Melius transitions into a full branding agency — channeling trained talent into visual identity, creative direction, campaign concepts, and social-first storytelling for real clients building real recognition.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ── FOUNDERS ─────────────────────────────────────────────────────── */}
      <section className="bg-cream py-16 md:py-20 px-6 md:px-10">
        <div className="max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <h2
              className="font-display font-bold text-ink uppercase mb-2"
              style={{ fontSize: "clamp(28px, 4vw, 44px)" }}
            >
              THE FOUNDERS
            </h2>
            <div className="mb-12" />
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-16 max-w-2xl mx-auto">
            {[
              { name: "SWECHHA KARN", image: "/images/founders/SwechhaKarn.png" },
              { name: "NASYA ESCOBAR", image: "/images/founders/NaysaEscobar.png" },
            ].map((founder, i) => (
              <AnimatedSection key={founder.name} delay={i * 0.12} className="flex flex-col items-center gap-5">
                <div className="relative w-52 h-52 rounded-full overflow-hidden border-2 border-ink/10">
                  <Image
                    src={founder.image}
                    alt={founder.name}
                    fill
                    className="object-cover object-top"
                    sizes="208px"
                  />
                </div>
                <div>
                  <p className="font-display font-bold text-ink text-[22px] tracking-wide uppercase">{founder.name}</p>
                  <p className="text-[12px] font-bold tracking-[0.15em] uppercase text-maroon mt-1">NYU ALUMNI</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── PANORAMIC IMAGE ──────────────────────────────────────────────── */}
      <div className="overflow-hidden">
        <Image
          src="/images/melius_backdrop.jpeg"
          alt="Melius studio"
          width={1128}
          height={191}
          className="w-full h-auto block"
          sizes="100vw"
        />
      </div>

    </main>
  )
}
