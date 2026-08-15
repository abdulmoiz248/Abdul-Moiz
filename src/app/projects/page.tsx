import type { Metadata } from 'next'
import ProjectsClient from './ProjectsClient'
import JsonLd from '@/components/seo/JsonLd'
import { breadcrumbSchema, projectListSchema } from '@/lib/jsonld'
import { projects } from '@/data/project'
import { SITE_NAME, OG_LOCALE, TWITTER_CARD_DEFAULT } from '@/lib/seo'

const description = `Browse ${projects.length}+ projects by Abdul Moiz — AI agents and RAG systems, machine learning models, full-stack web applications and systems work. Each with the stack, motivation and lessons learned.`

export const metadata: Metadata = {
  title: 'Projects — AI, Machine Learning & Full-Stack Work',
  description,
  keywords: [
    'Abdul Moiz projects',
    'AI projects',
    'machine learning projects',
    'full stack projects',
    'Next.js projects',
    'Python projects',
    'RAG projects',
    'LLM projects',
    'developer portfolio',
    'software engineering case studies',
  ],
  alternates: {
    canonical: '/projects',
  },
  openGraph: {
    title: `Projects | ${SITE_NAME}`,
    description:
      'A complete collection of my work — from AI agents and RAG pipelines to full-stack products and systems projects.',
    type: 'website',
    url: '/projects',
    siteName: SITE_NAME,
    locale: OG_LOCALE,
  },
  twitter: {
    card: TWITTER_CARD_DEFAULT,
    title: `Projects | ${SITE_NAME}`,
    description:
      'A complete collection of my work — from AI agents and RAG pipelines to full-stack products and systems projects.',
  },
}

export default function ProjectsPage() {
  return (
    <>
      <JsonLd data={projectListSchema(projects)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Projects', path: '/projects' },
        ])}
      />
      <ProjectsClient />
    </>
  )
}
