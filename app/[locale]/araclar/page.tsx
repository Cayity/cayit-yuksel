import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Navbar from '@/components/sections/Navbar'
import Footer from '@/components/sections/Footer'
import AnnouncementBar from '@/components/sections/AnnouncementBar'
import Tools from '@/components/sections/Tools'
import { getContent } from '@/lib/content'

const locales = ['tr', 'en']
const BASE_URL = 'https://cayityuksel.com'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const isTR = locale === 'tr'
  const title = isTR
    ? 'Hesaplama Araçları — Kalori, Makro, Yağ Oranı, FFMI, 1RM | Cayit Yüksel'
    : 'Fitness Calculators — Calories, Macros, Body Fat, FFMI, 1RM | Cayit Yüksel'
  const description = isTR
    ? 'Ücretsiz vücut geliştirme hesaplayıcıları: günlük kalori ve makro, vücut yağ oranı, FFMI, 1RM ve bar yükleme, VKİ, su ve kafein ihtiyacı.'
    : 'Free bodybuilding calculators: daily calories and macros, body fat, FFMI, 1RM and bar loading, BMI, water and caffeine intake.'
  const url = `${BASE_URL}/${locale}/araclar`
  return {
    title,
    description,
    alternates: { canonical: url, languages: { tr: `${BASE_URL}/tr/araclar`, en: `${BASE_URL}/en/araclar` } },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Cayit Yüksel',
      locale: isTR ? 'tr_TR' : 'en_US',
      type: 'website',
      images: [{ url: `${BASE_URL}/opengraph-image`, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [`${BASE_URL}/opengraph-image`] },
  }
}

export default async function AraclarPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!locales.includes(locale)) notFound()

  const messages = (await import(`@/messages/${locale}.json`)).default
  const content = await getContent()

  return (
    <main style={{ minHeight: '100vh', background: '#0a0a0a' }}>
      <AnnouncementBar text={locale === 'tr' ? content.announcement.tr : content.announcement.en} active={content.announcement.active} locale={locale} />
      <Navbar locale={locale} messages={messages} content={content} />
      <Tools locale={locale} t={messages.tools} heroImage={content.heroImage} />
      <Footer locale={locale} messages={messages} content={content} />
    </main>
  )
}
