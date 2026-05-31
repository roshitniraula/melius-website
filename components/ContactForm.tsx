"use client"

import { useState } from "react"

type Status = "idle" | "sending" | "success" | "error"

const projectTypes = [
  "Visual Identity",
  "Campaign Concept",
  "Creative Direction",
  "Social-First Storytelling",
  "Brand Strategy",
  "Not sure yet",
]

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus("sending")

    const form = e.currentTarget
    const data = new FormData(form)

    /*
     * TODO: Wire up your email service here.
     * Recommended: Resend (resend.com) — free tier, built for Next.js + Vercel.
     *
     * Steps:
     *   1. npm install resend
     *   2. Create /app/api/contact/route.ts
     *   3. Add RESEND_API_KEY to Vercel environment variables
     *   4. Replace the setTimeout below with a fetch to /api/contact
     *
     * Example API route in /app/api/contact/route.ts:
     *   import { Resend } from "resend"
     *   const resend = new Resend(process.env.RESEND_API_KEY)
     *   export async function POST(req: Request) {
     *     const body = await req.json()
     *     await resend.emails.send({
     *       from: "website@melius.studio",
     *       to: "contact@melius.com",
     *       subject: `New inquiry from ${body.name}`,
     *       text: JSON.stringify(body, null, 2),
     *     })
     *     return Response.json({ ok: true })
     *   }
     */
    await new Promise((r) => setTimeout(r, 800)) // remove when email is wired up
    setStatus("success")
  }

  if (status === "success") {
    return (
      <div className="py-16 text-center">
        <div className="w-px h-12 bg-maroon/30 mx-auto mb-8" />
        <p className="font-display text-maroon mb-3" style={{ fontSize: "clamp(24px, 3vw, 36px)" }}>
          Thanks — we&apos;ll be in touch.
        </p>
        <p className="text-ink/50 text-sm leading-relaxed max-w-xs mx-auto">
          We read every message and reply within a few days.
          While you wait, follow the work on Instagram.
        </p>
        <a
          href="https://instagram.com/melius.branding"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-8 text-xs tracking-[0.2em] uppercase text-maroon hover:text-ink transition-colors"
        >
          @melius.branding
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M1 9L9 1M9 1H4M9 1V6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </a>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Name + Company */}
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-xs tracking-[0.2em] uppercase text-ink/50 mb-2">
            Your name *
          </label>
          <input
            type="text"
            name="name"
            required
            placeholder="Jane Smith"
            className="w-full bg-transparent border-b border-ink/20 focus:border-maroon pb-3 text-ink placeholder:text-ink/25 text-sm outline-none transition-colors"
          />
        </div>
        <div>
          <label className="block text-xs tracking-[0.2em] uppercase text-ink/50 mb-2">
            Company / Brand
          </label>
          <input
            type="text"
            name="company"
            placeholder="Your brand"
            className="w-full bg-transparent border-b border-ink/20 focus:border-maroon pb-3 text-ink placeholder:text-ink/25 text-sm outline-none transition-colors"
          />
        </div>
      </div>

      {/* Email */}
      <div>
        <label className="block text-xs tracking-[0.2em] uppercase text-ink/50 mb-2">
          Email *
        </label>
        <input
          type="email"
          name="email"
          required
          placeholder="you@brand.com"
          className="w-full bg-transparent border-b border-ink/20 focus:border-maroon pb-3 text-ink placeholder:text-ink/25 text-sm outline-none transition-colors"
        />
      </div>

      {/* Project type */}
      <div>
        <label className="block text-xs tracking-[0.2em] uppercase text-ink/50 mb-3">
          What do you need?
        </label>
        <div className="flex flex-wrap gap-2">
          {projectTypes.map((type) => (
            <label key={type} className="cursor-pointer">
              <input type="radio" name="projectType" value={type} className="peer hidden" />
              <span className="block border border-ink/20 peer-checked:border-maroon peer-checked:bg-maroon peer-checked:text-chalk text-ink/60 px-4 py-2 text-xs tracking-[0.15em] uppercase hover:border-maroon/50 transition-colors">
                {type}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Message */}
      <div>
        <label className="block text-xs tracking-[0.2em] uppercase text-ink/50 mb-2">
          Tell us about it *
        </label>
        <textarea
          name="message"
          required
          rows={4}
          placeholder="What are you building? What do you need? Where are you in the process?"
          className="w-full bg-transparent border-b border-ink/20 focus:border-maroon pb-3 text-ink placeholder:text-ink/25 text-sm outline-none transition-colors resize-none"
        />
      </div>

      {/* Submit */}
      <div className="pt-2">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center gap-3 bg-maroon text-chalk px-10 py-4 text-xs tracking-[0.2em] uppercase hover:bg-ink transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {status === "sending" ? "Sending…" : "Send message"}
          {status !== "sending" && (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M1 11L11 1M11 1H4.5M11 1V8.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          )}
        </button>
        {status === "error" && (
          <p className="mt-3 text-xs text-red-600">
            Something went wrong. Email us directly at{" "}
            <a href="mailto:contact@melius.com" className="underline">
              contact@melius.com
            </a>
          </p>
        )}
      </div>
    </form>
  )
}
