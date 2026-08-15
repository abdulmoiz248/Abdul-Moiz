/** @type {import('next-sitemap').IConfig} */

// Import project data to generate dynamic routes
const { projects } = require('./src/data/project.ts');

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://abdul-moiz-b419.vercel.app').replace(
  /\/+$/,
  ''
);

// Must stay byte-for-byte identical to `projectSlug` in src/lib/seo.ts — if the two
// diverge the sitemap advertises URLs that 404.
const getSlug = (title) =>
  title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // remove punctuation such as parentheses
    .trim()
    .replace(/\s+/g, '-') // spaces -> hyphens
    .replace(/-+/g, '-'); // collapse repeats

// Generate dynamic project routes
const dynamicRoutes = projects.map((project) => ({
  loc: `/projects/${getSlug(project.title)}`,
  changefreq: 'monthly',
  priority: 0.7,
}));

module.exports = {
  siteUrl,
  generateRobotsTxt: true,
  generateIndexSitemap: true,
  autoLastmod: true,
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/.next/', '/job-assistant', '/leetcode'],
      },
    ],
    additionalSitemaps: [`${siteUrl}/sitemap.xml`],
  },
  // Define static pages with priority and changefreq
  additionalPaths: async () => [
    {
      loc: '/',
      changefreq: 'weekly',
      priority: 1.0,
    },
    {
      loc: '/projects',
      changefreq: 'weekly',
      priority: 0.9,
    },
    {
      loc: '/hygieia',
      changefreq: 'monthly',
      priority: 0.8,
    },
    {
      loc: '/gallery-of-trying',
      changefreq: 'monthly',
      priority: 0.6,
    },
    // Add dynamic project routes
    ...dynamicRoutes,
  ],
  exclude: [
    '/api/*',
    '/job-assistant', // access-gated tool, marked noindex
    '/leetcode/*', // proxy rewrite to leetcode.com, not our content
    '/*.json',
    '/sitemap.xml',
    '/robots.txt',
  ],
  // Format the sitemap
  changefreq: 'weekly',
  priority: 0.7,
};
