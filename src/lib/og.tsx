import { ImageResponse } from 'next/og'
import { SITE_URL } from './seo'

/** Shared dimensions — 1200x630 is the aspect ratio every major social platform crops to. */
export const OG_SIZE = { width: 1200, height: 630 }
export const OG_CONTENT_TYPE = 'image/png'

type OgOptions = {
  /** Small uppercase label above the title, e.g. "Projects". */
  eyebrow?: string
  title: string
  description?: string
  /** Chips rendered along the bottom, e.g. a tech stack. */
  tags?: string[]
}

/**
 * Renders a branded Open Graph card matching the site's dark/glow aesthetic.
 * Generated at build time by Next's file-based `opengraph-image` convention, so no
 * static 1200x630 assets need to be maintained by hand.
 */
export function renderOgImage({ eyebrow, title, description, tags }: OgOptions) {
  const domain = SITE_URL.replace(/^https?:\/\//, '')

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#050505',
          padding: '72px',
          position: 'relative',
        }}
      >
        {/* Ambient glows echoing the site's radial gradient treatment */}
        <div
          style={{
            position: 'absolute',
            top: -220,
            right: -160,
            width: 700,
            height: 700,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(99,102,241,0.34) 0%, rgba(5,5,5,0) 70%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: -260,
            left: -180,
            width: 640,
            height: 640,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(56,189,248,0.22) 0%, rgba(5,5,5,0) 70%)',
          }}
        />

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 56,
              height: 56,
              borderRadius: 16,
              background: 'linear-gradient(135deg, #6366f1 0%, #38bdf8 100%)',
              color: '#050505',
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            AM
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ color: '#fafafa', fontSize: 26, fontWeight: 600 }}>Abdul Moiz</span>
            <span style={{ color: '#8b8b96', fontSize: 18 }}>
              Full Stack &amp; Machine Learning Engineer
            </span>
          </div>
        </div>

        {/* Body */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {eyebrow ? (
            <span
              style={{
                color: '#818cf8',
                fontSize: 20,
                fontWeight: 600,
                letterSpacing: 4,
                textTransform: 'uppercase',
              }}
            >
              {eyebrow}
            </span>
          ) : null}

          <span
            style={{
              color: '#ffffff',
              fontSize: title.length > 42 ? 62 : 76,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: -2,
            }}
          >
            {title}
          </span>

          {description ? (
            <span
              style={{
                color: '#a1a1ab',
                fontSize: 28,
                lineHeight: 1.4,
                maxWidth: 940,
              }}
            >
              {description}
            </span>
          ) : null}
        </div>

        {/* Footer */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', gap: 12 }}>
            {(tags ?? []).slice(0, 5).map((tag) => (
              <span
                key={tag}
                style={{
                  display: 'flex',
                  padding: '10px 20px',
                  borderRadius: 999,
                  border: '1px solid rgba(129,140,248,0.35)',
                  background: 'rgba(99,102,241,0.12)',
                  color: '#c7d2fe',
                  fontSize: 20,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
          <span style={{ color: '#6b6b76', fontSize: 22 }}>{domain}</span>
        </div>
      </div>
    ),
    OG_SIZE
  )
}
