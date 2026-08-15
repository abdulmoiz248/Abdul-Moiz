import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'

export const alt = 'Hygieia — Healthcare AI Platform by Abdul Moiz'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return renderOgImage({
    eyebrow: 'Case Study',
    title: 'Hygieia — Healthcare AI',
    description:
      'A microservice healthcare platform: 10 services, 5 user roles, 4 AI engines and a LangGraph chatbot.',
    tags: ['NestJS', 'FastAPI', 'Next.js', 'Docker', 'LangGraph'],
  })
}
