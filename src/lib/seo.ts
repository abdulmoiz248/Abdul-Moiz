/**
 * Central SEO configuration.
 * Every page pulls its canonical URL, social handles and default share copy from here
 * so there is exactly one place to change when the domain or positioning changes.
 */

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://abdul-moiz-b419.vercel.app'
).replace(/\/+$/, '')

export const SITE_NAME = 'Abdul Moiz'
export const SITE_TITLE = 'Abdul Moiz — Full Stack & Machine Learning Engineer'
export const SITE_ROLE = 'Full Stack & Machine Learning Engineer'

export const SITE_DESCRIPTION =
  'Abdul Moiz is a full-stack and machine learning engineer building AI-powered products — agentic systems, RAG pipelines and production web apps with Next.js, FastAPI, NestJS and Python. Explore 45+ projects, experience and case studies.'

export const SITE_SHORT_DESCRIPTION =
  'Full-stack & ML engineer building AI-powered products, agentic systems and production web apps.'

export const SITE_KEYWORDS = [
  'Abdul Moiz',
  'Abdul Moiz Iqbal',
  'Abdul Moiz portfolio',
  'full stack developer',
  'machine learning engineer',
  'AI engineer',
  'AI developer portfolio',
  'Next.js developer',
  'FastAPI developer',
  'NestJS developer',
  'Python developer',
  'RAG',
  'LLM applications',
  'agentic AI',
  'freelance developer',
  'software engineer Pakistan',
]

export const AUTHOR_EMAIL = 'moiz20920@gmail.com'

/** Profiles used for `sameAs` in JSON-LD — helps search engines build an entity graph. */
export const SOCIAL_PROFILES = [
  'https://github.com/abdulmoiz248',
  'https://www.linkedin.com/in/abdul-moiz-170222246/',
  'https://leetcode.com/abdul248/',
  'https://www.instagram.com/_abdul__moiz_',
]

export const TWITTER_CARD_DEFAULT = 'summary_large_image' as const

/** Locale advertised to Open Graph consumers. */
export const OG_LOCALE = 'en_US'

/** Resolve any app path to a fully-qualified canonical URL. */
export function absoluteUrl(path = '/'): string {
  if (/^https?:\/\//i.test(path)) return path
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

/**
 * Canonical slug for a project title.
 *
 * NOTE: this must stay identical to the slug used by `next-sitemap.config.js`,
 * otherwise the sitemap advertises URLs that 404.
 */
export function projectSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // drop punctuation such as parentheses
    .trim()
    .replace(/\s+/g, '-') // spaces -> hyphens
    .replace(/-+/g, '-') // collapse repeats
}
