import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    // Serve modern formats (AVIF → WebP → original) for better performance.
    formats: ["image/avif", "image/webp"],
    // Cache optimized images for 30 days; avoids repeated re-optimization on Vercel.
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
}

export default nextConfig
