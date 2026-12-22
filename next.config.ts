import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    // The price table was merged into the services list.
    return [{ source: '/pricing', destination: '/services', permanent: true }]
  },
}

export default nextConfig
