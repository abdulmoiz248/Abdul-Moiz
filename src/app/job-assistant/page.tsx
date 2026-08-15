import type { Metadata } from 'next'
import JobAssistantClient from './JobAssistantClient'

export const metadata: Metadata = {
  title: 'Job Assistant',
  description: 'Private, access-gated tooling. Not indexed.',
  // Gated tool — kept out of search results and out of the sitemap.
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
}

export default function JobAssistantPage() {
  return <JobAssistantClient />
}
