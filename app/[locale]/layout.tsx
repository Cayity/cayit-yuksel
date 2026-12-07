import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import ScrollToTop from '@/components/ui/ScrollToTop'

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  return (
    <>
      {children}
      <WhatsAppFloat locale={locale} />
      <ScrollToTop locale={locale} />
    </>
  )
}
