import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Navbar from '@/components/sections/Navbar'
import Footer from '@/components/sections/Footer'
import { getContent } from '@/lib/content'
import GalleryClient from './GalleryClient'

const locales = ['tr', 'en']

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const content = await getContent()
  const seo = content.seo.galeri
  const title = locale === 'tr' ? seo.titleTR : seo.titleEN
  const description = locale === 'tr' ? seo.descTR : seo.descEN
  return {
    title,
    description,
    openGraph: { title, description },
  }
}

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!locales.includes(locale)) notFound()

  const messages = (await import(`@/messages/${locale}.json`)).default
  const content = await getContent()

  return (
    <div className="min-h-screen" style={{ background: '#0a0a0a' }}>
      <Navbar locale={locale} messages={messages} content={content} />

      <div style={{ paddingTop: '120px', paddingBottom: '80px', maxWidth: '1280px', margin: '0 auto', padding: '120px 24px 80px' }}>
        <p style={{ color: '#dc2626', fontWeight: 800, fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '12px' }}>
          {locale === 'tr' ? '/// GALERİ' : '/// GALLERY'}
        </p>
        <h1 style={{
          fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          fontWeight: 900, color: 'white', textTransform: 'uppercase',
          letterSpacing: '0.04em', marginBottom: '48px', lineHeight: 1.1,
        }}>
          {locale === 'tr'
            ? (content.galleryTitle?.tr || 'SOSYAL MEDYA GALERİSİ')
            : (content.galleryTitle?.en || 'SOCIAL MEDIA GALLERY')}
        </h1>

        <GalleryClient photos={content.socialPhotos || []} locale={locale} />
      </div>

      <Footer locale={locale} messages={messages} content={content} />
    </div>
  )
}
