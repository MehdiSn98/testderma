import HeroSlider from '@/components/home-sections/HeroSlider'
import CallToAction from '@/components/home-sections/CallToAction'
import FeaturesGrid from '@/components/home-sections/FeaturesGrid'
import AboutSection from '@/components/home-sections/AboutSection'
import MedicalBackground from '@/components/home-sections/MedicalBackground'
import { getHeroServices, getHomePageData, getSiteSettings } from '@/lib/payload'

export default async function HomePage() {
  const [heroServices, homeData, siteSettings] = await Promise.all([
    getHeroServices(),
    getHomePageData(),
    getSiteSettings(),
  ])

  return (
    <div className="relative w-full flow-root space-y-8 sm:space-y-16 lg:space-y-20 m-0 p-0">
      {/* بکگراند لبه به لبه کل ارتفاع و عرض رو کاور می‌کنه */}
      <MedicalBackground />

      {/* ۱. اسلایدر اصلی */}
      <div className="mx-auto pt-6 sm:pt-10 sm:mb-24">
        <HeroSlider slides={heroServices} />
      </div>

      {/* ۲. سکشن ویژگی‌های کلینیک */}
      <FeaturesGrid items={homeData.features} />

      {/* ۳. سکشن رزرو و تماس */}
      <CallToAction data={homeData} settings={siteSettings} />

      {/* ۴. سکشن معرفی پزشک و آمار */}
      <AboutSection data={homeData} />
    </div>
  )
}
