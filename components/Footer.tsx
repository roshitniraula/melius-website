import Link from "next/link"

export default function Footer() {
  return (
    <footer className="bg-ink text-chalk py-16 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        {/* Top row */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-10 border-b border-chalk/10 pb-10 mb-10">
          <div>
            <p className="font-display text-5xl text-chalk tracking-[0.1em] leading-none mb-3">
              MELIUS
            </p>
            <p className="text-chalk/40 text-xs tracking-[0.2em] uppercase">
              New York · Marketing · Branding · Culture
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-chalk/40 text-xs tracking-[0.2em] uppercase">Work with us</p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 border border-chalk/30 text-chalk px-6 py-3 text-xs tracking-[0.2em] uppercase hover:bg-chalk hover:text-ink transition-colors"
            >
              Start a project
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M1 11L11 1M11 1H4M11 1V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-6 text-xs tracking-[0.2em] uppercase text-chalk/50">
            <a
              href="https://instagram.com/melius.branding"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-chalk transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://www.threads.net/@melius.branding"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-chalk transition-colors"
            >
              Threads
            </a>
            <a
              href="https://linkedin.com/company/melius-branding"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-chalk transition-colors"
            >
              LinkedIn
            </a>
          </div>

          <p className="text-chalk/25 text-xs tracking-wider">
            © 2025 Melius. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
