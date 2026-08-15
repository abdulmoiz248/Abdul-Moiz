import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/leetcode/:path*',
        destination: 'https://leetcode.com/:path*',
      },
    ];
  },

  async redirects() {
    return [
      // Project slugs now strip punctuation (see `projectSlug` in src/lib/seo.ts).
      // The old parenthesised URL was previously linked, so preserve its link equity.
      {
        source: '/projects/e-commerce-system-(ms-sql-project)',
        destination: '/projects/e-commerce-system-ms-sql-project',
        permanent: true,
      },
      // Common inbound variations people type or that get linked from resumes.
      { source: '/project', destination: '/projects', permanent: true },
      { source: '/work', destination: '/projects', permanent: true },
      { source: '/gallery', destination: '/gallery-of-trying', permanent: true },
      { source: '/fyp', destination: '/hygieia', permanent: true },
    ];
  },

  async headers() {
    return [
      {
        // The /leetcode proxy serves third-party HTML under our domain — keep it out
        // of the index so it cannot be treated as duplicate content.
        source: '/leetcode/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
      {
        source: '/job-assistant',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ];
  },
};

export default nextConfig;
