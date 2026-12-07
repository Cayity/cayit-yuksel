import type { SiteContent } from './content'

/*
 * Admin panelinden gelen içerik (paketler, yorumlar, hakkımda) yalnızca
 * Türkçe tutuluyor. İngilizce sayfalarda bu metinler messages/en.json'daki
 * karşılıklarıyla değiştirilir; fiyat Euro gösterilir.
 */

type Pkg = SiteContent['packages'][number]
type MsgItem = { id: string; name?: string; duration: string; price: string; description: string; tag: string; features: string[]; whatsapp_msg: string }

/** "12 Hafta", "Pro Paket — 12 Hafta", "STARTER - 6 Hafta" gibi etiketleri İngilizceye çevirir */
export function localizeLabel(label: string, locale: string): string {
  if (locale === 'tr' || !label) return label
  return label
    .replace(/(\d+)\s*Hafta(lık)?/gi, (_, n) => `${n} ${n === '1' ? 'Week' : 'Weeks'}`)
    .replace(/(\d+)\s*Ay(lık)?\b/gi, (_, n) => `${n} ${n === '1' ? 'Month' : 'Months'}`)
    .replace(/\bPaketi?\b/gi, 'Package')
}

/** "€75", "75 €", "75" → "75" */
export function eurAmount(priceEur: string | undefined, fallback = ''): string {
  const m = (priceEur || '').match(/\d+(?:[.,]\d+)?/)
  return m ? m[0] : fallback
}

export interface LocalizedPackage extends Pkg {
  /** Gösterilecek tutar (TR: "3.000", EN: "75") */
  displayPrice: string
  /** Para birimi simgesi (TR: "₺", EN: "€") */
  symbol: string
  /** Simge tutarın önünde mi (EN: €75) */
  symbolFirst: boolean
}

/** Paketi dile göre hazırlar: TR'de admin içeriği aynen, EN'de çeviri + Euro */
export function localizePackages(packages: Pkg[], locale: string, messages: Record<string, unknown>): LocalizedPackage[] {
  const t = (messages.packages || {}) as { items?: MsgItem[]; features?: Record<string, string> }
  const msgMap = Object.fromEntries((t.items || []).map(i => [i.id, i]))

  return packages.map(pkg => {
    if (locale === 'tr') {
      return { ...pkg, displayPrice: pkg.price, symbol: '₺', symbolFirst: false }
    }
    const m = msgMap[pkg.id]
    return {
      ...pkg,
      duration: localizeLabel(pkg.duration, locale) || m?.duration || '',
      description: m?.description || pkg.description,
      tag: m?.tag || pkg.tag,
      features: m ? m.features.map(k => t.features?.[k] || k) : pkg.features,
      whatsapp_msg: m?.whatsapp_msg || pkg.whatsapp_msg,
      displayPrice: eurAmount(pkg.priceEur, m?.price || ''),
      symbol: '€',
      symbolFirst: true,
    }
  })
}
