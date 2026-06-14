import Link from "next/link"
import Image from "next/image"
import HeroAnimation from "@/components/HeroAnimation"
import ProjectCard from "@/components/ProjectCard"
import AnimatedSection from "@/components/AnimatedSection"
import { projects } from "@/data/projects"

/* Show the first 8 projects on the homepage grid — prioritized in data/projects.ts
   so image-complete projects appear before placeholder-only entries. */
const featuredProjects = projects.slice(0, 8)

export default function Home() {
  return (
    <main>
      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <section className="relative pt-20 pb-32 text-center overflow-hidden">
        <Image
          src="/images/backdrop-design.png"
          alt=""
          aria-hidden="true"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/60" />
        <HeroAnimation />

        {/* Wavy SVG divider */}
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-full z-10"
          style={{ height: 64 }}
        >
          <path d="M0,46 C320,86 1040,6 1440,40 L1440,80 L0,80 Z" fill="#FEFEFE" />
        </svg>
      </section>

      {/* ── INTRO: HEADLINE + VIDEO ───────────────────────────────────────── */}
      <section className="bg-chalk py-16 md:py-24 px-6 md:px-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          <AnimatedSection>
            <p className="text-[13px] font-bold tracking-[0.08em] uppercase text-ink mb-3">
              A BRANDING STUDIO FOR BRANDS WITH A POINT OF VIEW.
            </p>
            <h2
              className="font-display font-bold text-ink leading-[0.94] uppercase mb-6"
              style={{ fontSize: "clamp(38px, 6vw, 72px)" }}
            >
              WE BRAND THINGS<br />PEOPLE REMEMBER
            </h2>
            <p className="text-[17px] text-ink/65 mb-8 max-w-xl leading-relaxed">
              Strategy, content, and creative direction rooted in culture.
            </p>
            <Link
              href="/projects"
              className="inline-flex items-center gap-3 bg-maroon text-chalk font-bold tracking-[0.06em] uppercase text-[14px] px-10 py-4 hover:bg-ink transition-colors"
            >
              VIEW PROJECTS
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M1 12L12 1M12 1H4.5M12 1V8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
            </Link>
          </AnimatedSection>

          <AnimatedSection delay={0.12}>
            <p className="text-[11px] font-bold tracking-[0.25em] uppercase text-maroon mb-3">
              MELIUS IN MOTION
            </p>
            <div className="relative overflow-hidden bg-ink shadow-2xl">
              <video
                controls
                preload="metadata"
                playsInline
                poster="/images/melius_cover.jpeg"
                className="w-full block"
                style={{ aspectRatio: "16/9", objectFit: "contain", background: "#000" }}
              >
                <source src="/images/Other Materials/Screen Recording.mp4" type="video/mp4" />
              </video>
            </div>
            <p className="mt-3 text-[11px] tracking-[0.08em] uppercase text-ink/35">
              FROM THE MELIUS REEL — @melius.branding
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* ── SERVICES / THREE PILLARS ──────────────────────────────────────── */}
      <section
        className="relative py-16 md:py-20 px-6 md:px-10"
        style={{
          backgroundColor: "#0d0a0b",
          backgroundImage:
            "radial-gradient(circle at 30% 20%,rgba(94,13,28,0.55),transparent 50%)," +
            "radial-gradient(circle at 75% 85%,rgba(0,0,0,0.6),transparent 60%)," +
            "repeating-linear-gradient(120deg,rgba(255,255,255,0.025) 0,rgba(255,255,255,0.025) 1px,transparent 1px,transparent 9px)",
        }}
      >
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-14 md:gap-6 items-start">
          {/* Melius Takes */}
          <AnimatedSection delay={0} className="flex flex-col items-center text-center border-b md:border-b-0 md:border-r border-cream/15 pb-10 md:pb-0 pr-0 md:pr-10">
            <svg width="80" height="80" viewBox="0 0 100 100" fill="none" stroke="#F0E9E1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-60">
              <path d="M50 18 C34 18 24 30 24 44 C24 55 31 60 35 66 C37 69 38 72 38 76 L62 76 C62 72 63 69 65 66 C69 60 76 55 76 44 C76 30 66 18 50 18 Z" />
              <path d="M42 82 L58 82 M44 88 L56 88" />
              <path d="M50 8 L50 2 M22 20 L18 16 M78 20 L82 16 M14 44 L8 44 M86 44 L92 44" />
            </svg>
            <p className="mt-6 font-display font-bold text-cream uppercase tracking-[0.12em] text-[18px]">
              MELIUS TAKES
            </p>
            <p className="mt-3 max-w-[220px] text-[13px] leading-relaxed text-cream/55">
              Sharp, opinionated branding and marketing observations. Authority-building format.
            </p>
            <a
              href="https://www.linkedin.com/company/meliusbranding/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.15em] uppercase text-cream/50 hover:text-cream transition-colors"
            >
              See on LinkedIn →
            </a>
          </AnimatedSection>

          {/* Melius Makes */}
          <AnimatedSection delay={0.1} className="flex flex-col items-center text-center border-b md:border-b-0 md:border-r border-cream/15 pb-10 md:pb-0 pr-0 md:pr-10">
            <svg width="80" height="80" viewBox="0 0 100 100" fill="none" stroke="#F0E9E1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-60">
              <circle cx="50" cy="50" r="34" />
              <rect x="34" y="40" width="22" height="20" rx="4" />
              <path d="M56 46 L68 41 L68 59 L56 54 Z" />
            </svg>
            <p className="mt-6 font-display font-bold text-cream uppercase tracking-[0.12em] text-[18px]">
              MELIUS MAKES
            </p>
            <p className="mt-3 max-w-[220px] text-[13px] leading-relaxed text-cream/55">
              Original brand concepts, hypothetical rebrands, mood boards, and packaging mockups.
            </p>
            <Link
              href="/projects"
              className="mt-5 inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.15em] uppercase text-cream/50 hover:text-cream transition-colors"
            >
              View projects →
            </Link>
          </AnimatedSection>

          {/* Brand Consulting */}
          <AnimatedSection delay={0.2} className="flex flex-col items-center text-center">
            <svg width="80" height="80" viewBox="0 0 110 100" fill="none" stroke="#F0E9E1" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-60">
              <rect x="14" y="24" width="56" height="40" rx="3" />
              <path d="M10 70 L74 70" />
              <circle cx="42" cy="38" r="6" />
              <path d="M32 54 C32 47 52 47 52 54" />
              <rect x="76" y="38" width="26" height="44" rx="5" />
              <circle cx="89" cy="54" r="4.5" />
              <path d="M81 70 C81 65 97 65 97 70" />
            </svg>
            <p className="mt-6 font-display font-bold text-cream uppercase tracking-[0.12em] text-[18px]">
              BRAND CONSULTING
            </p>
            <p className="mt-3 max-w-[220px] text-[13px] leading-relaxed text-cream/55">
              Strategy and direction for brands that want to be remembered.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 text-[12px] font-bold tracking-[0.15em] uppercase text-cream/50 hover:text-cream transition-colors"
            >
              Start a project →
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ── ABOUT TEASER ──────────────────────────────────────────────────── */}
      <section className="bg-chalk py-16 md:py-20 px-6 md:px-10">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <AnimatedSection>
            <p className="font-display font-bold text-[24px] tracking-[0.06em] uppercase text-ink mb-1">
              ABOUT MELIUS
            </p>
            <h2
              className="font-display font-bold text-maroon uppercase leading-[0.95] mb-6"
              style={{ fontSize: "clamp(36px, 5vw, 58px)" }}
            >
              CREATED TO CREATE
            </h2>
            <p className="text-[16px] leading-relaxed text-ink/75 mb-4 max-w-lg">
              Melius is a New York–based branding studio founded by two NYU alumni, focused on building brands that people recognize before they&apos;re explained.
            </p>
            <p className="text-[16px] leading-relaxed text-ink/75 mb-8 max-w-lg">
              Visual identity, creative direction, campaign concepts, and social-first storytelling — bold brand worlds at the intersection of culture, strategy, and design.
            </p>
            <Link
              href="/about"
              className="font-bold tracking-[0.06em] uppercase text-[14px] text-maroon border-b-2 border-maroon pb-0.5 hover:text-ink hover:border-ink transition-colors"
            >
              READ OUR STORY →
            </Link>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src="/images/Melius_branding.jpeg"
                alt="Melius founders"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── CLIENT LOGOS MARQUEE ──────────────────────────────────────────── */}
      <section
        className="overflow-hidden py-7"
        style={{
          backgroundColor: "#5E0D1C",
          backgroundImage:
            "radial-gradient(circle at 20% 30%,rgba(255,230,225,0.07),transparent 45%)," +
            "radial-gradient(circle at 85% 75%,rgba(0,0,0,0.55),transparent 55%)," +
            "repeating-radial-gradient(circle at 50% 50%,rgba(0,0,0,0.10) 0,rgba(0,0,0,0.10) 2px,transparent 2px,transparent 6px)",
        }}
      >
        <div
          className="flex w-max text-cream melius-marquee"
          style={{ animation: "melMarquee 36s linear infinite" }}
        >
          {[0, 1].map((dupe) => (
            <div key={dupe} className="flex items-center" aria-hidden={dupe === 1}>
              {[
                { label: "COLOMBIAN GREEN", sub: "EST · 2025" },
                null,
                { label: "LATE NIGHT BRINE" },
                null,
                { label: "BURN BOOK" },
                null,
                { label: "FIRECRACKER" },
                null,
                { label: "OVO" },
                null,
                { label: "PETALIE" },
                null,
                { label: "FRY HEAVEN" },
                null,
                { label: "KOOL CHERRY", sub: "CLIENT" },
                null,
                { label: "JOYRIDE" },
                null,
                { label: "FOUND IT" },
                null,
                { label: "PIGEON CLUB" },
                null,
              ].map((item, i) =>
                item === null ? (
                  <span key={i} className="w-px h-8 bg-cream/25 mx-1" />
                ) : (
                  <span
                    key={i}
                    className="flex flex-col items-center justify-center px-10 min-w-[160px] text-center font-display font-bold uppercase text-[20px] tracking-[0.1em]"
                  >
                    {item.label}
                    {item.sub && (
                      <span className="text-[9px] tracking-[0.3em] opacity-50 mt-0.5 font-sans font-bold not-italic">
                        {item.sub}
                      </span>
                    )}
                  </span>
                )
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── SELECTED PROJECTS ─────────────────────────────────────────────── */}
      <section className="bg-chalk py-16 md:py-20 px-6 md:px-10">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="flex items-end justify-between mb-12">
            <div>
              <p className="text-[12px] font-bold tracking-[0.2em] uppercase text-maroon mb-2">
                MELIUS MAKES
              </p>
              <h2
                className="font-display font-bold text-ink uppercase"
                style={{ fontSize: "clamp(28px, 4vw, 44px)" }}
              >
                SELECTED WORK
              </h2>
            </div>
            <Link
              href="/projects"
              className="hidden md:flex items-center gap-2 text-[12px] font-bold tracking-[0.15em] uppercase text-ink/40 hover:text-maroon transition-colors"
            >
              All projects
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M1 11L11 1M11 1H4.5M11 1V8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </Link>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-10">
            {/* slice(0, 4): Colombian Green, Late Night Brine, Burn Book, Firecracker */}
            {featuredProjects.slice(0, 4).map((project, i) => (
              <ProjectCard key={project.slug} project={project} index={i} sizes="(max-width: 640px) 100vw, 50vw" />
            ))}
          </div>

          <AnimatedSection className="mt-10 text-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-3 bg-maroon text-chalk font-bold tracking-[0.06em] uppercase text-[13px] px-10 py-4 hover:bg-ink transition-colors"
            >
              VIEW ALL PROJECTS
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M1 12L12 1M12 1H4.5M12 1V8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* ── TAGLINE CTA BAND ──────────────────────────────────────────────── */}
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
            className="font-display font-bold text-chalk uppercase mx-auto max-w-4xl leading-tight"
            style={{ fontSize: "clamp(26px, 4vw, 46px)" }}
          >
            WE OVERTHINK BRANDS SO YOU DON&apos;T HAVE TO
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
