import type { Metadata } from "next"
import { Cormorant_Garamond } from "next/font/google"
import "./globals.css"
import Nav from "@/components/Nav"
import Footer from "@/components/Footer"
import PageWrapper from "@/components/PageWrapper"

/*
 * Display font — Cormorant Garamond as stand-in for TAN Pearl.
 * See globals.css for instructions on switching to TAN Pearl.
 */
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
})

export const metadata: Metadata = {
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
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={cormorant.variable}>
      <body className="antialiased">
        <PageWrapper>
          <Nav />
          {children}
          <Footer />
        </PageWrapper>
      </body>
    </html>
  )
}
