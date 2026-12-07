import type { MetadataRoute } from 'next'
import { TOOL_SLUGS } from '@/lib/tools'

const BASE_URL = 'https://cayityuksel.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const locales = ['tr', 'en']
  const pages = [
    '', '/hakkimda', '/paketler', '/basvuru', '/sss', '/iletisim', '/galeri', '/araclar',
    ...Object.values(TOOL_SLUGS).map(slug => `/araclar/${slug}`),
  ]

  return locales.flatMap((locale) =>
    pages.map((page) => ({
      url: `${BASE_URL}/${locale}${page}`,
      lastModified: new Date(),
      changeFrequency: page === '' ? 'weekly' : 'monthly' as const,
      priority: page === '' ? 1.0 : 0.8,
    }))
  )
}
