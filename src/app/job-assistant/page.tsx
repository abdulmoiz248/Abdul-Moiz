import type { Metadata } from 'next'
import JobAssistantClient from './JobAssistantClient'

export const metadata: Metadata = {
  title: 'Job Assistant',
  robots: { index: false, follow: false },
}

export default function JobAssistantPage() {
  return <JobAssistantClient />
}
