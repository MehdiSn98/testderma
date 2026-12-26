import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import ScrollHandler from '@/components/layout/scrollHandler'
import InitialPreloader from '@/components/common/InitialPreloader'
import { getSiteSettings } from '@/lib/payload'
import './styles.css'

export const dynamic = 'force-dynamic'

const SITE_URL = 'https://drsananzadeh.ir'

export async function generateMetadata() {
  const settings = await getSiteSettings()
  const iconUrl = `/icons/icon-${settings.theme || 'cream-coffee'}.png?v=${settings.theme || 'cream-coffee'}`
  const defaultTitle = `${settings.clinicName} | ${settings.clinicSubtitle}`

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: defaultTitle,
      template: `%s | ${settings.clinicName}`,
    },
    description: settings.footerDescription,
    keywords: [
      settings.clinicName,
      'دکتر صدیقه سنان زاده',
      'دکتر سنان زاده',
      'سنان زاده',
      'متخصص پوست و مو',
      'متخصص پوست و مو آبادان',
      'متخصص پوست آبادان',
      'بهترین متخصص پوست آبادان',
      'دکتر پوست آبادان',
      'کلینیک زیبایی آبادان',
      'لیزر CO2 فرکشنال',
      'لیزر RF فرکشنال ترمیا',
      'تزریق بوتاکس و فیلر',
      'dr sananzadeh',
      'sananzadeh',
    ],
    alternates: {
      canonical: '/',
    },
    openGraph: {
      type: 'website',
      locale: 'fa_IR',
      url: SITE_URL,
      siteName: settings.clinicName,
      title: defaultTitle,
      description: settings.footerDescription,
      images: [
        {
          url: '/images/doctor-portrait.webp',
          width: 600,
          height: 600,
          alt: settings.clinicName,
        },
      ],
    },
    robots: {
      index: true,
      follow: true,
    },
    icons: {
      icon: iconUrl,
      shortcut: iconUrl,
      apple: `/icons/icon-${settings.theme || 'cream-coffee'}.png`,
    },
  }
}

export default async function RootLayout({ children }) {
  const settings = await getSiteSettings()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name: settings.clinicName,
    alternateName: ['دکتر سنان زاده', 'دکتر صدیقه سنان زاده', 'Dr. Sananzadeh'],
    description: settings.footerDescription,
    url: SITE_URL,
    telephone: settings.phoneHref || settings.phone,
    image: `${SITE_URL}/images/doctor-portrait.webp`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: settings.address,
      addressLocality: 'آبادان',
      addressRegion: 'خوزستان',
      addressCountry: 'IR',
    },
    areaServed: {
      '@type': 'City',
      name: 'آبادان',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 30.333715,
      longitude: 48.2878604,
    },
    openingHours: settings.workingHours,
    medicalSpecialty: 'Dermatology',
  }

  return (
    <html lang="fa" dir="rtl" data-theme={settings.theme} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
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
