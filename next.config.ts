import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
      },
      {
        protocol: 'https',
        hostname: 'www.yourknowledgebuddy.com',
      },
      {
        protocol: 'https',
        hostname: 'yourknowledgebuddy.com',
      },
    ],
  },
}

export default nextConfig
