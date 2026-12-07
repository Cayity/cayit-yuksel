'use client'

import Image from 'next/image'
import { useState, useEffect, useCallback } from 'react'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

interface Props {
  locale?: string
  photos: string[]
}

export default function GalleryClient({ photos, locale = 'tr' }: Props) {
  const [lightbox, setLightbox] = useState<number | null>(null)

  const close = () => setLightbox(null)
  const prev = useCallback(() => {
    setLightbox(i => i === null ? null : (i - 1 + photos.length) % photos.length)
  }, [photos.length])
  const next = useCallback(() => {
    setLightbox(i => i === null ? null : (i + 1) % photos.length)
  }, [photos.length])

  useEffect(() => {
    if (lightbox === null) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === 'ArrowRight') next()
    }
    window.addEventListener('keydown', handler)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handler)
      document.body.style.overflow = ''
    }
  }, [lightbox, prev, next])

  if (photos.length === 0) {
    return (
      <p style={{ color: '#6b7280', textAlign: 'center', padding: '80px 0', fontSize: '1rem' }}>
        {locale === 'tr' ? 'Henüz fotoğraf eklenmemiş.' : 'No photos yet.'}
      </p>
    )
  }

  return (
    <>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
        gap: '4px',
      }}>
        {photos.map((photo, i) => (
          <button
            key={i}
            onClick={() => setLightbox(i)}
            style={{
              position: 'relative', aspectRatio: '1', display: 'block',
              overflow: 'hidden', background: '#111', border: 'none',
              cursor: 'pointer', padding: 0,
            }}
            className="gallery-item"
          >
            <Image
              src={photo}
              alt={`${locale === 'tr' ? 'Fotoğraf' : 'Photo'} ${i + 1}`}
              fill
              style={{ objectFit: 'cover', transition: 'transform 0.4s' }}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
            <div className="gallery-overlay" style={{
              position: 'absolute', inset: 0,
              background: 'rgba(0,0,0,0)',
              transition: 'background 0.3s',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}
                style={{ width: 28, height: 28, color: 'white', opacity: 0, transition: 'opacity 0.3s' }}
                className="gallery-zoom-icon"
              >
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" /><path d="M11 8v6M8 11h6" />
              </svg>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          onClick={close}
          style={{
            position: 'fixed', inset: 0, zIndex: 999,
            background: 'rgba(0,0,0,0.95)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          {/* Kapat */}
          <button
            onClick={close}
            style={{
              position: 'absolute', top: 20, right: 20,
              background: 'none', border: 'none', color: 'white',
              cursor: 'pointer', padding: '8px', lineHeight: 0,
              zIndex: 10,
            }}
          >
            <X size={32} />
          </button>

          {/* Önceki */}
          <button
            onClick={e => { e.stopPropagation(); prev() }}
            style={{
              position: 'absolute', left: 20, top: '50%', transform: 'translateY(-50%)',
              background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white',
              cursor: 'pointer', padding: '12px', lineHeight: 0, borderRadius: '4px',
              zIndex: 10,
            }}
          >
            <ChevronLeft size={28} />
          </button>

          {/* Fotoğraf */}
          <div
            onClick={e => e.stopPropagation()}
            style={{
              position: 'relative',
              maxWidth: 'min(90vw, 800px)',
              maxHeight: '90vh',
              width: '100%',
              aspectRatio: '1',
            }}
          >
            <Image
              src={photos[lightbox]}
              alt={`${locale === 'tr' ? 'Fotoğraf' : 'Photo'} ${lightbox + 1}`}
              fill
              style={{ objectFit: 'contain' }}
              sizes="90vw"
              priority
            />
          </div>

          {/* Sonraki */}
          <button
            onClick={e => { e.stopPropagation(); next() }}
            style={{
              position: 'absolute', right: 20, top: '50%', transform: 'translateY(-50%)',
              background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white',
              cursor: 'pointer', padding: '12px', lineHeight: 0, borderRadius: '4px',
              zIndex: 10,
            }}
          >
            <ChevronRight size={28} />
          </button>

          {/* Sayaç */}
          <div style={{
            position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)',
            color: 'rgba(255,255,255,0.5)', fontSize: '13px', fontWeight: 600,
          }}>
            {lightbox + 1} / {photos.length}
          </div>
        </div>
      )}

      <style>{`
        .gallery-item:hover .gallery-overlay { background: rgba(0,0,0,0.5) !important; }
        .gallery-item:hover .gallery-zoom-icon { opacity: 1 !important; }
        .gallery-item:hover img { transform: scale(1.05); }
      `}</style>
    </>
  )
}
