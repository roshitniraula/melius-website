import { NextRequest, NextResponse } from "next/server"

// Basic RFC-5322-ish check — catches typos without being overly strict.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: NextRequest) {
  try {
    const { name, email, brand, message } = await request.json()

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json({ error: "Invalid email address" }, { status: 400 })
    }

    if (!process.env.RESEND_API_KEY) {
      // Email delivery not yet configured — form shows the direct-email fallback.
      // To activate:
      //   1. npm install resend
      //   2. Add RESEND_API_KEY to .env.local and Vercel environment variables
      return NextResponse.json({ error: "Email service not configured" }, { status: 503 })
    }

    const { Resend } = await import("resend")
    const resend = new Resend(process.env.RESEND_API_KEY)
    const { error } = await resend.emails.send({
      from: "Melius Website <noreply@meliusbranding.com>",
      to: "sk9533@nyu.edu",
      replyTo: email,
      subject: `New inquiry from ${name}${brand ? ` (${brand})` : ""}`,
      text: `Name: ${name}\nEmail: ${email}${brand ? `\nBrand: ${brand}` : ""}\n\nMessage:\n${message}`,
    })

    if (error) {
      console.error("Resend send failed:", error)
      return NextResponse.json({ error: "Email service error" }, { status: 502 })
    }

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 })
  }
}
