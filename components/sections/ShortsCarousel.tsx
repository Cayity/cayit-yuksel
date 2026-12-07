'use client'

import { useState, useRef, useEffect } from 'react'
import { X, Play } from 'lucide-react'

interface Short { url: string; title: string }
interface Props { shorts: Short[]; locale?: string }

function getVideoId(url: string): string | null {
  const m = url.match(/shorts\/([a-zA-Z0-9_-]{11})/) || url.match(/v=([a-zA-Z0-9_-]{11})/) || url.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/)
  return m ? m[1] : null
}

function getThumbnail(videoId: string) {
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
}

const CARD_WIDTH = 216 // 200px kart + 16px gap
const INTERVAL = 3000

export default function ShortsCarousel({ shorts, locale = 'tr' }: Props) {
  const [lightbox, setLightbox] = useState<number | null>(null)
  const [paused, setPaused] = useState(false)
  const trackRef = useRef<HTMLDivElement>(null)
  const posRef = useRef(0)
  const rafRef = useRef<number | null>(null)
  const lastTimeRef = useRef<number | null>(null)

  const validShorts = (shorts || []).filter(s => getVideoId(s.url))
  if (validShorts.length === 0) return null

  // Seamless loop için kartları 3x klonla
  const tripled = [...validShorts, ...validShorts, ...validShorts]
  const totalW = validShorts.length * CARD_WIDTH

  // Başlangıç pozisyonu: ortadaki kopyanın başı
  useEffect(() => {
    posRef.current = totalW
    if (trackRef.current) trackRef.current.style.transform = `translateX(-${posRef.current}px)`
  }, [totalW])

  const pausedRef = useRef(false)
  useEffect(() => { pausedRef.current = paused }, [paused])

  useEffect(() => {
    const animate = (ts: number) => {
      if (lastTimeRef.current === null) lastTimeRef.current = ts
      const delta = ts - lastTimeRef.current
      lastTimeRef.current = ts

      if (!pausedRef.current) {
        const speed = CARD_WIDTH / INTERVAL
        posRef.current += speed * delta
        if (posRef.current >= totalW * 2) posRef.current -= totalW
        if (posRef.current < totalW) posRef.current += totalW
        if (trackRef.current) trackRef.current.style.transform = `translateX(-${posRef.current}px)`
      }
      rafRef.current = requestAnimationFrame(animate)
    }
    rafRef.current = requestAnimationFrame(animate)
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current) }
  }, [totalW])

  function close(){ setLightbox(null) }
  function prev() { setLightbox(i => i === null ? null : (i - 1 + validShorts.length) % validShorts.length) }
  function next() { setLightbox(i => i === null ? null : (i + 1) % validShorts.length) }

  // Lightbox açıkken keyboard
  useEffect(() => {
    if (lightbox === null) return
    const h = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', h)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', h); document.body.style.overflow = '' }
  }, [lightbox])

  return (
    <section style={{ padding: '60px 0', background: '#0d0d0d', overflow: 'hidden' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 2rem' }}>
        {/* Başlık — ortalı */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <p style={{ color: '#dc2626', fontWeight: 800, fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '8px' }}>
            /// YOUTUBE SHORTS
          </p>
          <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 900, color: 'white', textTransform: 'uppercase', margin: 0, lineHeight: 1.1 }}>
            {locale === 'tr' ? 'SON VİDEOLAR' : 'LATEST VIDEOS'}
          </h2>
        </div>
      </div>

      {/* Sonsuz carousel track */}
      <div
        style={{ overflow: 'hidden', cursor: 'grab' }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          ref={trackRef}
          style={{ display: 'flex', gap: '16px', willChange: 'transform' }}
        >
          {tripled.map((short, i) => {
            const videoId = getVideoId(short.url)!
            const realIdx = i % validShorts.length
            return (
              <button
                key={i}
                onClick={() => setLightbox(realIdx)}
                style={{ flexShrink: 0, width: '200px', background: 'none', border: 'none', cursor: 'pointer', padding: 0, textAlign: 'left' }}
                className="short-card"
              >
                <div style={{ position: 'relative', width: '200px', height: '356px', borderRadius: '10px', overflow: 'hidden', background: '#1a1a1a' }}>
                  <img
                    src={getThumbnail(videoId)}
                    alt={short.title || `Short ${realIdx + 1}`}
                    loading="lazy"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }}
                    className="short-thumb"
                  />
                  <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.3s' }} className="short-overlay">
                    <div style={{ width: '52px', height: '52px', borderRadius: '50%', background: 'rgba(220,38,38,0.9)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'transform 0.2s' }} className="short-play">
                      <Play size={22} fill="white" color="white" style={{ marginLeft: '3px' }} />
                    </div>
                  </div>
                  <div style={{ position: 'absolute', top: '10px', left: '10px', background: '#dc2626', color: 'white', fontSize: '10px', fontWeight: 800, letterSpacing: '0.08em', padding: '3px 8px', borderRadius: '4px' }}>
                    SHORTS
                  </div>
                </div>
                {short.title && (
                  <p style={{ color: '#d1d5db', fontSize: '13px', fontWeight: 600, marginTop: '10px', lineHeight: 1.4, paddingLeft: '2px' }}>
                    {short.title}
                  </p>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (() => {
        const videoId = getVideoId(validShorts[lightbox].url)!
        return (
          <div onClick={close} style={{ position: 'fixed', inset: 0, zIndex: 999, background: 'rgba(0,0,0,0.93)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <button onClick={close} style={{ position: 'absolute', top: 20, right: 20, background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: '8px', lineHeight: 0, zIndex: 10 }}>
              <X size={32} />
            </button>
            <button onClick={e => { e.stopPropagation(); prev() }} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', cursor: 'pointer', padding: '12px', lineHeight: 0, borderRadius: '4px', zIndex: 10, fontSize: '20px', fontWeight: 700 }}>
              ‹
            </button>
            <div onClick={e => e.stopPropagation()} style={{ width: 'min(380px, 90vw)', aspectRatio: '9/16', borderRadius: '12px', overflow: 'hidden', background: '#000' }}>
              <iframe
                src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
                style={{ width: '100%', height: '100%', border: 'none' }}
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            </div>
            <button onClick={e => { e.stopPropagation(); next() }} style={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', cursor: 'pointer', padding: '12px', lineHeight: 0, borderRadius: '4px', zIndex: 10, fontSize: '20px', fontWeight: 700 }}>
              ›
            </button>
            <div style={{ position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)', color: 'rgba(255,255,255,0.5)', fontSize: '13px', fontWeight: 600 }}>
              {lightbox + 1} / {validShorts.length}
            </div>
          </div>
        )
      })()}

      <style>{`
        .short-card:hover .short-thumb { transform: scale(1.04); }
        .short-card:hover .short-overlay { background: rgba(0,0,0,0.2) !important; }
        .short-card:hover .short-play { transform: scale(1.12); }
      `}</style>
    </section>
  )
}
