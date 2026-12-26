import ServicesList from '@/components/services/ServicesList'
import { getServices } from '@/lib/payload'

export const metadata = {
  title: 'خدمات تخصصی کلینیک در آبادان | متخصص پوست و مو',
  description: 'ارائه برترین خدمات زیبایی، لیزر و درمانی پوست و مو در آبادان با پیشرفته‌ترین تجهیزات روز دنیا',
}

export default async function ServicesPage() {
  const services = await getServices()

  return (
    <main className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* هدر صفحه */}
        <div className="text-center space-y-3">
          <h1 className="text-3xl sm:text-4xl font-bold text-clinic-coffee-dark">
            خدمات تخصصی کلینیک
          </h1>
          <p className="text-sm sm:text-base text-clinic-coffee-light max-w-2xl mx-auto">
            ارائه برترین خدمات زیبایی و درمانی با پیشرفته‌ترین تجهیزات روز دنیا
          </p>
        </div>

        {/* لیست کامل خدمات */}
        <ServicesList services={services} />
      </div>
    </main>
  )
}
