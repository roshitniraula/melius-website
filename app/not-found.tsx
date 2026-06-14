import Link from "next/link"

export default function NotFound() {
  return (
    <main className="min-h-[70vh] bg-chalk flex flex-col items-center justify-center px-6 text-center">
      <p className="text-[11px] font-bold tracking-[0.3em] uppercase text-maroon mb-4">404</p>
      <h1
        className="font-display font-bold text-ink uppercase leading-none mb-6"
        style={{ fontSize: "clamp(48px, 10vw, 100px)" }}
      >
        NOT FOUND
      </h1>
      <p className="text-[16px] text-ink/60 max-w-md mb-10 leading-relaxed">
        This page doesn&apos;t exist — or it moved. Let&apos;s get you back to the work.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-3 bg-maroon text-chalk font-bold tracking-[0.06em] uppercase text-[13px] px-10 py-4 hover:bg-ink transition-colors"
      >
        BACK TO HOME
      </Link>
    </main>
  )
}
