/**
 * Structured-data (schema.org) builders.
 *
 * These power rich results: the Person/WebSite graph enables the knowledge panel and
 * sitelinks search box, BreadcrumbList renders the breadcrumb trail under results, and
 * CreativeWork gives each project page an indexable entity of its own.
 */

import {
  SITE_URL,
  SITE_NAME,
  SITE_ROLE,
  SITE_DESCRIPTION,
  SOCIAL_PROFILES,
  AUTHOR_EMAIL,
  absoluteUrl,
  projectSlug,
} from './seo'

const PERSON_ID = `${SITE_URL}/#person`
const SITE_ID = `${SITE_URL}/#website`

export function personSchema() {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: SITE_NAME,
    alternateName: 'Abdul Moiz Iqbal',
    url: SITE_URL,
    image: absoluteUrl('/me-2.jpg'),
    email: `mailto:${AUTHOR_EMAIL}`,
    jobTitle: SITE_ROLE,
    description: SITE_DESCRIPTION,
    sameAs: SOCIAL_PROFILES,
    knowsAbout: [
      'Full Stack Development',
      'Machine Learning',
      'Artificial Intelligence',
      'Large Language Models',
      'Retrieval Augmented Generation',
      'Next.js',
      'React',
      'Python',
      'FastAPI',
      'NestJS',
    ],
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: 'COMSATS University Islamabad',
      sameAs: 'https://www.comsats.edu.pk/',
    },
  }
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': SITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    inLanguage: 'en',
    publisher: { '@id': PERSON_ID },
  }
}

/**
 * Site-wide graph (Person + WebSite), rendered from the root layout so the entity
 * definitions are available on every route for other schemas to reference by @id.
 */
export function siteGraph() {
  return {
    '@context': 'https://schema.org',
    '@graph': [personSchema(), websiteSchema()],
  }
}

/** Home page only: marks the landing page as the canonical profile for the Person. */
export function profilePageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${SITE_URL}/#profilepage`,
    url: SITE_URL,
    name: `${SITE_NAME} — ${SITE_ROLE}`,
    description: SITE_DESCRIPTION,
    isPartOf: { '@id': SITE_ID },
    about: { '@id': PERSON_ID },
    mainEntity: { '@id': PERSON_ID },
    primaryImageOfPage: absoluteUrl('/me-2.jpg'),
  }
}

type Crumb = { name: string; path: string }

export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  }
}

type ProjectLike = {
  title: string
  description: string
  fullDescription?: string
  imageUrl: string
  techStack: string[]
  category: string
  githubUrl?: string
  deployedUrl?: string
}

export function projectSchema(project: ProjectLike) {
  const url = absoluteUrl(`/projects/${projectSlug(project.title)}`)
  const sameAs = [project.deployedUrl, project.githubUrl].filter(Boolean) as string[]

  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    '@id': `${url}#project`,
    name: project.title,
    headline: project.title,
    url,
    description: project.fullDescription || project.description,
    abstract: project.description,
    image: absoluteUrl(project.imageUrl),
    keywords: project.techStack.join(', '),
    genre: project.category,
    inLanguage: 'en',
    author: { '@id': PERSON_ID },
    creator: { '@id': PERSON_ID },
    isPartOf: { '@id': SITE_ID },
    ...(sameAs.length ? { sameAs } : {}),
  }
}

/** Projects index: an ItemList so Google can surface individual projects as sitelinks. */
export function projectListSchema(projects: ProjectLike[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${SITE_URL}/projects#collection`,
    url: absoluteUrl('/projects'),
    name: `Projects by ${SITE_NAME}`,
    description:
      'A complete collection of AI, machine learning, full-stack and systems projects built by Abdul Moiz.',
    isPartOf: { '@id': SITE_ID },
    about: { '@id': PERSON_ID },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: projects.length,
      itemListElement: projects.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: project.title,
        url: absoluteUrl(`/projects/${projectSlug(project.title)}`),
      })),
    },
  }
}
