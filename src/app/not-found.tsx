import type { Metadata } from 'next'
import NotFoundClient from './NotFoundClient'

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'This page does not exist. Head back to the homepage to explore projects and work.',
  // A 404 should never be indexed, but it should still pass link equity onward.
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return <NotFoundClient />
}
