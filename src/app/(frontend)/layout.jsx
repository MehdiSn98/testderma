import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import ScrollHandler from '@/components/layout/scrollHandler'
import InitialPreloader from '@/components/common/InitialPreloader'
import { getSiteSettings } from '@/lib/payload'
import './styles.css'

export const dynamic = 'force-dynamic'

export async function generateMetadata() {
  const settings = await getSiteSettings()
  return {
    title: {
      default: `${settings.clinicName} | ${settings.clinicSubtitle}`,
      template: `%s | ${settings.clinicName}`,
    },
    description: settings.footerDescription,
  }
}

export default async function RootLayout({ children }) {
  const settings = await getSiteSettings()

  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <head>
        <link
          rel="preload"
          as="image"
          href={settings.loaderPosterImage || '/images/logo-closed.webp'}
        />
        <link rel="preload" as="video" href="/videos/clinic-logo.mp4" type="video/mp4" />
      </head>
      <body className="bg-[#faf6f0] text-[#3b271a] antialiased font-yekan min-h-screen flex flex-col justify-between m-0 p-0">
        <InitialPreloader posterSrc={settings.loaderPosterImage} />
        <ScrollHandler />
        <Header settings={settings} />
        <main className="flex-grow w-full relative">{children}</main>
        <Footer settings={settings} />
      </body>
    </html>
  )
}
