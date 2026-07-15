import Link from "next/link"
import CitySkyline from "@/components/CitySkyline"

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-chalk py-12 px-6 md:px-10">
      <CitySkyline />
      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Three-column row */}
        <div className="grid grid-cols-1 md:grid-cols-3 items-end gap-8 border-b border-chalk/10 pb-8 mb-6">
          {/* Studio info */}
          <div className="flex flex-col gap-3">
            <span
              className="font-display font-bold text-chalk uppercase"
              style={{ fontSize: 16, letterSpacing: "0.12em", opacity: 0.9 }}
            >
              MELIUS
            </span>
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-chalk/40">
              BRANDING STUDIO · NEW YORK
            </p>
          </div>

          {/* Social icon buttons — white glyphs, no chip */}
          <div className="flex gap-5 justify-start md:justify-center items-center">
            {/* Instagram */}
            <a
              href="https://instagram.com/melius.branding"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center text-chalk/70 hover:text-chalk transition-all duration-300 hover:scale-110"
              aria-label="Instagram"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            {/* Threads */}
            <a
              href="https://www.threads.net/@melius.branding"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center text-chalk/70 hover:text-chalk transition-all duration-300 hover:scale-110"
              aria-label="Threads"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z" />
              </svg>
            </a>
            {/* LinkedIn */}
            <a
              href="https://linkedin.com/company/meliusbranding"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center text-chalk/70 hover:text-chalk transition-all duration-300 hover:scale-110"
              aria-label="LinkedIn"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M4.98 3.5A2.5 2.5 0 1 0 5 8.5 2.5 2.5 0 0 0 4.98 3.5zM3 9.5h4V21H3zM10 9.5h3.8v1.6h.05c.53-.95 1.83-1.95 3.77-1.95 4 0 4.4 2.4 4.4 5.5V21h-4v-4.9c0-1.17-.02-2.67-1.9-2.67-1.9 0-2.2 1.27-2.2 2.58V21H10z" />
              </svg>
            </a>
            {/* Email */}
            <a
              href="mailto:hello@meliusbranding.com"
              className="w-9 h-9 flex items-center justify-center text-chalk/70 hover:text-chalk transition-all duration-300 hover:scale-110"
              aria-label="Email"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3.5 6.5 12 13l8.5-6.5" />
              </svg>
            </a>
          </div>

          {/* Nav links */}
          <div className="flex flex-col items-start md:items-end gap-2 font-bold text-[12px] tracking-[0.05em] uppercase">
            <Link href="/" className="text-cream hover:text-chalk transition-colors">Home</Link>
            <Link href="/about" className="text-cream hover:text-chalk transition-colors">About Us</Link>
            <Link href="/projects" className="text-cream hover:text-chalk transition-colors">Projects</Link>
            <Link href="/contact" className="text-cream hover:text-chalk transition-colors">Contact</Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-2 text-[11px] tracking-widest uppercase text-chalk/35 text-center md:text-left">
          <span>© {new Date().getFullYear()} MELIUS</span>
          <span>Designed by RN</span>
          <span>@melius.branding</span>
        </div>
      </div>
    </footer>
  )
}
