import type { Metadata, Viewport } from "next"
import { Bodoni_Moda } from "next/font/google"
import "./globals.css"
import Nav from "@/components/Nav"
import Footer from "@/components/Footer"
import PageWrapper from "@/components/PageWrapper"
import { siteUrl } from "@/lib/siteUrl"

/*
 * Bodoni Moda — web fallback for BRASIKA (primary display font).
 * Once BRASIKA font files are added to /public/fonts/, it will take precedence
 * automatically via the @font-face declaration in globals.css.
 */
const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
})

export const viewport: Viewport = {
  themeColor: "#5E0D1C",
  width: "device-width",
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000")
  ),
  title: {
    default: "Melius — We overthink brands so you don't have to",
    template: "%s — Melius",
  },
  description:
    "Melius is a New York branding studio building identity systems, campaigns, and creative direction for brands at the start of something.",
  keywords: [
    "social-first branding",
    "branding studio",
    "NYC branding agency",
    "visual identity",
    "brand strategy",
    "Gen Z marketing",
    "Melius Makes",
    "Melius Takes",
  ],
  openGraph: {
    title: "Melius — Social-First Branding Studio",
    description: "We overthink brands so you don't have to. New York.",
    images: ["/images/melius_cover.jpeg"],
    siteName: "Melius",
  },
  twitter: {
    card: "summary_large_image",
    title: "Melius — Social-First Branding Studio",
    description: "We overthink brands so you don't have to.",
  },
  alternates: { canonical: "/" },
}

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://meliusbranding.com/#organization",
      name: "Melius",
      url: "https://meliusbranding.com",
      description:
        "A New York branding studio building identity systems, campaigns, and creative direction for brands at the start of something.",
      email: "hello@meliusbranding.com",
      logo: {
        "@type": "ImageObject",
        url: "https://meliusbranding.com/images/melius_cover.jpeg",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "New York",
        addressRegion: "NY",
        addressCountry: "US",
      },
      sameAs: [
        "https://instagram.com/melius.branding",
        "https://www.threads.net/@melius.branding",
        "https://linkedin.com/company/meliusbranding",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://meliusbranding.com/#website",
      name: "Melius",
      url: "https://meliusbranding.com",
      publisher: { "@id": "https://meliusbranding.com/#organization" },
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={bodoni.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-maroon focus:text-chalk focus:font-bold focus:uppercase focus:tracking-widest focus:text-[12px] focus:px-6 focus:py-3"
        >
          Skip to content
        </a>
        <PageWrapper>
          <Nav />
          <div id="main-content" tabIndex={-1}>
            {children}
          </div>
          <Footer />
        </PageWrapper>
      </body>
    </html>
  )
}
