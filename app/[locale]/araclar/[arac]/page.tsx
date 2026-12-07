import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Navbar from '@/components/sections/Navbar'
import Footer from '@/components/sections/Footer'
import AnnouncementBar from '@/components/sections/AnnouncementBar'
import Tools from '@/components/sections/Tools'
import { getContent } from '@/lib/content'
import { TOOL_SLUGS, tabFromSlug } from '@/lib/tools'

const locales = ['tr', 'en']
const BASE_URL = 'https://cayityuksel.com'

type Params = { params: Promise<{ locale: string; arac: string }> }
type ToolPage = { title: string; desc: string; h1: string; faq: Array<{ q: string; a: string }> }

async function loadPage(locale: string, slug: string) {
  const tab = tabFromSlug(slug)
  if (!locales.includes(locale) || !tab) return null
  const messages = (await import(`@/messages/${locale}.json`)).default
  return { tab, messages, page: messages.tools.pages[tab] as ToolPage }
}

export function generateStaticParams() {
  return locales.flatMap(locale => Object.values(TOOL_SLUGS).map(arac => ({ locale, arac })))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale, arac } = await params
  const data = await loadPage(locale, arac)
  if (!data) return {}
  const { title, desc: description } = data.page
  const url = `${BASE_URL}/${locale}/araclar/${arac}`
  return {
    title,
    description,
    alternates: { canonical: url, languages: { tr: `${BASE_URL}/tr/araclar/${arac}`, en: `${BASE_URL}/en/araclar/${arac}` } },
    openGraph: {
      title,
      description,
      url,
      siteName: 'Cayit Yüksel',
      locale: locale === 'tr' ? 'tr_TR' : 'en_US',
      type: 'website',
      images: [{ url: `${BASE_URL}/opengraph-image`, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [`${BASE_URL}/opengraph-image`] },
  }
}

export default async function AracPage({ params }: Params) {
  const { locale, arac } = await params
  const data = await loadPage(locale, arac)
  if (!data) notFound()
  const { tab, messages, page } = data
  const content = await getContent()
  const isTR = locale === 'tr'

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: page.faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Cayit Yüksel', item: `${BASE_URL}/${locale}` },
        { '@type': 'ListItem', position: 2, name: isTR ? 'Hesaplama Araçları' : 'Calculators', item: `${BASE_URL}/${locale}/araclar` },
        { '@type': 'ListItem', position: 3, name: page.h1.replace(/\n/g, ' '), item: `${BASE_URL}/${locale}/araclar/${arac}` },
      ],
    },
  ]

  return (
    <main style={{ minHeight: '100vh', background: '#0a0a0a' }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <AnnouncementBar text={isTR ? content.announcement.tr : content.announcement.en} active={content.announcement.active} locale={locale} />
      <Navbar locale={locale} messages={messages} content={content} />
      <Tools locale={locale} t={messages.tools} heroImage={content.heroImage} initialTab={tab} />
      <Footer locale={locale} messages={messages} content={content} />
    </main>
  )
}
