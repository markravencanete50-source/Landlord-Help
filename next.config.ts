import type { NextConfig } from 'next'

const live = process.env.NODE_ENV === 'production'

// Next.js puts small scripts and styles inside the page, so 'unsafe-inline' has to stay. Everything else is this site only.
const POLICY = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${live ? '' : " 'unsafe-eval'"}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "media-src 'self'",
  `connect-src 'self'${live ? '' : ' ws:'}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ')

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Content-Security-Policy', value: POLICY },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
        ],
      },
    ]
  },
  async redirects() {
    // The price table was merged into the services list.
    return [{ source: '/pricing', destination: '/services', permanent: true }]
  },
}

export default nextConfig
