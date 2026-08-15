import fs from "fs"
import path from "path"
import type { Metadata } from "next"
import Intro from "@/components/museum/intro"
import Gallery from "@/components/museum/gallery"
import JsonLd from "@/components/seo/JsonLd"
import { breadcrumbSchema } from "@/lib/jsonld"
import { SITE_NAME, OG_LOCALE, TWITTER_CARD_DEFAULT } from "@/lib/seo"

const description =
  "A minimalist black-and-white gallery of experiments, unfinished ideas and creative misfires by Abdul Moiz — the attempts that never shipped, kept on purpose."

export const metadata: Metadata = {
  title: "Gallery of Trying — Experiments & Unfinished Ideas",
  description,
  keywords: [
    'gallery of trying',
    'Abdul Moiz gallery',
    'design experiments',
    'creative process',
    'unfinished projects',
    'digital art',
    'developer sketchbook',
  ],
  alternates: {
    canonical: '/gallery-of-trying',
  },
  openGraph: {
    title: `Gallery of Trying | ${SITE_NAME}`,
    description,
    type: 'website',
    url: '/gallery-of-trying',
    siteName: SITE_NAME,
    locale: OG_LOCALE,
  },
  twitter: {
    card: TWITTER_CARD_DEFAULT,
    title: `Gallery of Trying | ${SITE_NAME}`,
    description,
  },
}

export default async function Page() {
  const folderPath = path.join(process.cwd(), "public/museum")
  const files = fs.readdirSync(folderPath)
  const supportedExtensions = [".png", ".jpg", ".jpeg", ".webp", ".gif"]

  const items = files
    .filter(file => supportedExtensions.some(ext => file.toLowerCase().endsWith(ext)))
    .map((file) => ({
      // Derive a readable title from the filename so alt text describes the image
      // instead of an opaque "Image 7" — crawlers and screen readers both use it.
      title: file
        .replace(/\.[^.]+$/, '')
        .replace(/[-_]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .replace(/\b\w/g, (c) => c.toUpperCase()),
      src: `/museum/${file}`,
    }))

  return (
    <main className="relative min-h-screen bg-background  noise-overlay overflow-hidden">
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Gallery of Trying', path: '/gallery-of-trying' },
        ])}
      />
      {/* Radial glow effect */}
      <div className="absolute inset-0 gradient-radial-glow" />
      
      {/* Subtle grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      <div className="relative z-10">
        <section className="mx-auto max-w-6xl px-6 py-16 md:py-20 pt-32">
          <Intro />
        </section>

        <section className="mx-auto max-w-7xl px-6 pb-24">
          <Gallery items={items} />
        </section>
      </div>
    </main>
  )
}
