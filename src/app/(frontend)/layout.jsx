import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import ScrollHandler from '@/components/layout/scrollHandler'
import InitialPreloader from '@/components/common/InitialPreloader'
import { getSiteSettings } from '@/lib/payload'
import './styles.css'

export const dynamic = 'force-dynamic'

export async function generateMetadata() {
  const settings = await getSiteSettings()
  const iconUrl = `/icons/icon-${settings.theme || 'cream-coffee'}.png?v=${settings.theme || 'cream-coffee'}`

  return {
    title: {
      default: `${settings.clinicName} | ${settings.clinicSubtitle}`,
      template: `%s | ${settings.clinicName}`,
    },
    description: settings.footerDescription,
    icons: {
      icon: iconUrl,
      shortcut: iconUrl,
      apple: `/icons/icon-${settings.theme || 'cream-coffee'}.png`,
    },
  }
}

export default async function RootLayout({ children }) {
  const settings = await getSiteSettings()

  return (
    <html lang="fa" dir="rtl" data-theme={settings.theme} suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          as="image"
          href={settings.loaderPosterImage || '/images/logo-closed.webp'}
        />
        <link rel="preload" as="video" href="/videos/clinic-logo.mp4" type="video/mp4" />
      </head>
      <body className="bg-clinic-cream-light text-clinic-coffee-dark antialiased font-yekan min-h-screen flex flex-col justify-between m-0 p-0 transition-colors duration-300">
        <InitialPreloader posterSrc={settings.loaderPosterImage} />
        <ScrollHandler />
        <Header settings={settings} />
        <main className="flex-grow w-full relative">{children}</main>
        <Footer settings={settings} />
      </body>
    </html>
  )
}
