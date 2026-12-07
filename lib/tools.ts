// Hesaplama araçlarının URL'leri: /[locale]/araclar/<slug>
export const TOOL_TABS = ['kcal', 'rm', 'bf', 'ffmi', 'bmi', 'water', 'caf'] as const
export type ToolTab = typeof TOOL_TABS[number]

export const TOOL_SLUGS: Record<ToolTab, string> = {
  kcal: 'kalori-hesaplama',
  rm: '1rm-hesaplama',
  bf: 'yag-orani-hesaplama',
  ffmi: 'ffmi-hesaplama',
  bmi: 'vki-hesaplama',
  water: 'su-ihtiyaci-hesaplama',
  caf: 'kafein-hesaplama',
}

export const tabFromSlug = (slug: string): ToolTab | undefined =>
  (Object.keys(TOOL_SLUGS) as ToolTab[]).find(k => TOOL_SLUGS[k] === slug)
