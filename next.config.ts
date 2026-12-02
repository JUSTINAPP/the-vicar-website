import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Images uploaded from the WHP dashboard (Supabase Storage)
      { protocol: 'https', hostname: '*.supabase.co' },
    ],
  },
  async redirects() {
    // Old WordPress URLs -> new pages, so existing Google results and
    // Instagram links keep working after the switch.
    return [
      { source: '/rosas', destination: '/eat-drink#rosas', permanent: true },
      { source: '/the-bistro', destination: '/eat-drink#bistro', permanent: true },
      { source: '/eat-drink/group-dining', destination: '/eat-drink#group-dining', permanent: true },
      { source: '/group-dining', destination: '/eat-drink#group-dining', permanent: true },
      { source: '/FAQS', destination: '/faqs', permanent: true },
      { source: '/privacy-policy', destination: '/privacy', permanent: true },
      { source: '/category/:path*', destination: '/whats-on', permanent: true },
      { source: '/author/:path*', destination: '/whats-on', permanent: true },
      { source: '/feed', destination: '/whats-on', permanent: true },
      { source: '/wp-admin', destination: '/', permanent: true },
      { source: '/wp-content/:path*', destination: '/', permanent: true },
    ]
  },
}

export default nextConfig
