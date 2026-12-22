import { ImageResponse } from 'next/og'
import type { NextRequest } from 'next/server'

export const runtime = 'edge'

const size = { width: 1200, height: 630 }

// ImageResponse can't read the next/font files (woff2), so it needs its own TTFs.
async function loadFonts() {
  const [serif, serifItalic, geist] = await Promise.all([
    fetch(new URL('./fonts/InstrumentSerif-Regular.ttf', import.meta.url)).then(r => r.arrayBuffer()),
    fetch(new URL('./fonts/InstrumentSerif-Italic.ttf', import.meta.url)).then(r => r.arrayBuffer()),
    fetch(new URL('./fonts/Geist-Regular.ttf', import.meta.url)).then(r => r.arrayBuffer()),
  ])
  return [
    { name: 'Instrument Serif', data: serif, weight: 400 as const, style: 'normal' as const },
    { name: 'Instrument Serif', data: serifItalic, weight: 400 as const, style: 'italic' as const },
    { name: 'Geist', data: geist, weight: 400 as const, style: 'normal' as const },
  ]
}

function Logo() {
  return (
    <svg width="56" height="56" viewBox="0 0 375 375" fill="#27457a">
      <path d="M 196.519531 4.851562 L 178.949219 4.851562 L 178.949219 366.363281 L 196.519531 366.363281 Z" />
      <path d="M 369.726562 176.871094 L 5.769531 176.871094 L 5.769531 194.390625 L 369.726562 194.390625 Z" />
      <path d="M 65.238281 51.628906 L 52.804688 63.988281 L 310.128906 319.609375 L 322.617188 307.242188 Z" />
      <path d="M 310.128906 51.628906 L 52.804688 307.25 L 65.238281 319.566406 L 322.617188 63.980469 Z" />
      <path d="M 22.542969 109.398438 L 15.898438 125.578125 L 352.972656 261.964844 L 359.621094 245.8125 Z" />
      <path d="M 248.296875 15.007812 L 110.96875 349.800781 L 127.273438 356.390625 L 264.601562 21.589844 Z" />
      <path d="M 353.394531 109.992188 L 15.746094 244.964844 L 22.316406 261.199219 L 359.976562 126.226562 Z" />
      <path d="M 127.839844 14.792969 L 111.535156 21.308594 L 247.367188 356.691406 L 263.671875 350.179688 Z" />
    </svg>
  )
}

function titleSize(title: string) {
  if (title.length > 60) return 84
  if (title.length > 40) return 96
  if (title.length > 20) return 112
  return 144
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const title = searchParams.get('title')
  const fonts = await loadFonts()
  const isSiteCard = !title || title === 'SERP Secrets'

  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#fafafa',
          color: '#686868',
          fontFamily: 'Geist',
          fontSize: 28,
          padding: '64px 80px 56px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Logo />
          {title && <span>Blog</span>}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h1
            style={{
              display: 'flex',
              fontFamily: 'Instrument Serif',
              fontSize: isSiteCard ? 168 : titleSize(title),
              fontWeight: 400,
              color: '#171717',
              margin: 0,
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
              ...(isSiteCard && { gap: '48px' }),
            }}
          >
            {isSiteCard ? (
              <>
                <span>SERP</span>
                <span style={{ fontStyle: 'italic', color: '#27457a' }}>Secrets</span>
              </>
            ) : (
              title
            )}
          </h1>
          {!title && (
            <p style={{ fontSize: 36, margin: 0 }}>Thoughts on SEO, AI, and the future of search.</p>
          )}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderTop: '2px solid #e5e5e5',
            paddingTop: '28px',
          }}
        >
          {title && <span style={{ color: '#171717' }}>SERP Secrets</span>}
          <span>serp-secrets.com</span>
        </div>
      </div>
    ),
    { ...size, fonts }
  )
}
