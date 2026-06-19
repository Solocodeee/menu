import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [],
  },
  // Performance
  compress: true,
  poweredByHeader: false,
}

export default nextConfig
