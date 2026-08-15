import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'
import { projects } from '@/data/project'

export const alt = 'Projects by Abdul Moiz'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return renderOgImage({
    eyebrow: 'Portfolio',
    title: `${projects.length}+ Projects`,
    description:
      'AI agents, machine learning models, full-stack products and systems work — the complete collection.',
    tags: ['AI', 'Machine Learning', 'Full Stack', 'Systems'],
  })
}
