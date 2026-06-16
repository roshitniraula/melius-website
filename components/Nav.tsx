"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
]

function isActive(href: string, pathname: string): boolean {
  return href === "/" ? pathname === "/" : pathname.startsWith(href)
}

export default function Nav() {
  const pathname = usePathname()

  return (
    <nav aria-label="Main" className="sticky top-0 z-50 flex items-center justify-between bg-ink px-4 sm:px-6 md:px-10 h-16 border-b border-white/10">
      {/* Logo */}
      <Link href="/" className="hover:opacity-70 transition-opacity shrink-0">
        <span
          className="font-display font-bold text-chalk uppercase"
          style={{ fontSize: 20, letterSpacing: "0.12em" }}
        >
          MELIUS
        </span>
      </Link>

      {/* Nav links — always visible */}
      <div className="flex items-center gap-4 sm:gap-7 md:gap-10">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive(link.href, pathname) ? "page" : undefined}
            className={`text-[11px] sm:text-[12px] md:text-[13px] font-bold tracking-[0.06em] md:tracking-[0.08em] uppercase transition-colors whitespace-nowrap ${
              isActive(link.href, pathname)
                ? "text-chalk"
                : "text-chalk/55 hover:text-chalk"
            }`}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  )
}
