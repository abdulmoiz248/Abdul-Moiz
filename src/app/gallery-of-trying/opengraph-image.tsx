import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og'

export const alt = 'Gallery of Trying — experiments and unfinished ideas by Abdul Moiz'
export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE

export default function Image() {
  return renderOgImage({
    eyebrow: 'Gallery',
    title: 'Gallery of Trying',
    description:
      'A black-and-white archive of experiments, unfinished ideas and creative misfires — the work behind the work.',
    tags: ['Experiments', 'Design', 'Process'],
  })
}
