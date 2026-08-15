import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'

export const alt = 'Abdul Moiz — Full Stack & Machine Learning Engineer'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return renderOgImage({
    title: 'Building Intelligent Systems',
    description:
      'Full-stack and machine learning engineer shipping AI-powered products — agentic systems, RAG pipelines and production web apps.',
    tags: ['Next.js', 'Python', 'FastAPI', 'LLMs', 'NestJS'],
  })
}
