'use client'

import ImageWithSkeleton from '@/components/common/ImageWithSkeleton'
import { useScrollReveal } from '@/hooks/useScrollReveal'

const defaultStats = [
  { value: '+۱۰', label: 'سال تجربه' },
  { value: '+۵۰۰۰', label: 'مراجعین رضایتمند' },
  { value: '۱۰۰٪', label: 'تجهیزات اورجینال' },
]

export default function AboutSection({ data }) {
  const [aboutRef, isVisible] = useScrollReveal(0.15)
  const aboutBadge = data?.aboutBadge || 'آشنایی با پزشک'
  const doctorBadge = data?.doctorBadge || 'متخصص پوست و مو'
  const aboutTitle = data?.aboutTitle || 'درباره پزشک متخصص'
  const aboutBio =
    data?.aboutBio ||
    'متخصص پوست، مو، زیبایی و لیزر با سال‌ها تجربه در درمان بیماری‌های پوستی و اجرای متدهای نوین جوانسازی. هدف ما ارائه خدمات تشخیصی و درمانی مبتنی بر مدرن‌ترین استانداردهای پزشکی روز دنیا، در محیطی کاملاً ایمن، استریل و آرام برای شما عزیزان است.'
  const doctorImage = data?.doctorImage || '/images/doctor-portrait.webp'
  const stats = data?.stats && data.stats.length > 0 ? data.stats : defaultStats

  return (
    <section
      ref={aboutRef}
      className="max-w-6xl mx-auto px-4 sm:px-6 mt-16 sm:mt-24 mb-12"
    >
      <div
        className={`bg-clinic-cream-light rounded-3xl p-6 sm:p-10 md:p-12 border border-clinic-border/40 shadow-clinic-card hover:shadow-clinic-card-hover flex flex-col md:flex-row items-center gap-8 md:gap-12 relative overflow-hidden transition-all duration-1000 ease-out transform ${
          isVisible
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-16 pointer-events-none'
        }`}
      >
        {/* دکور پس زمینه */}
        <div className="absolute top-0 left-0 w-40 h-40 bg-clinic-cream-card/40 rounded-full blur-3xl pointer-events-none" />

        <div className="relative shrink-0">
          <div className="w-40 h-40 sm:w-52 sm:h-52 rounded-full bg-gradient-to-tr from-clinic-coffee-dark via-clinic-gold to-clinic-cream-card p-1.5 shadow-lg ring-2 ring-clinic-border/50">
            <div className="w-full h-full bg-clinic-cream-dark rounded-full overflow-hidden flex items-center justify-center relative">
              {doctorImage ? (
                <ImageWithSkeleton
                  src={doctorImage}
                  alt={aboutTitle}
                  fill
                  sizes="(max-width: 640px) 160px, 208px"
                  className="object-cover object-center"
                />
              ) : (
                <span className="text-6xl sm:text-7xl select-none">👩‍⚕️</span>
              )}
            </div>
          </div>

          <div className="absolute -bottom-2 right-1/2 translate-x-1/2 whitespace-nowrap bg-clinic-coffee-dark text-clinic-cream-light text-[11px] font-bold px-3.5 py-1 rounded-full shadow-md border-2 border-clinic-cream-light">
            {doctorBadge}
          </div>
        </div>

        <div className="flex-1 text-right relative z-10">
          <span className="inline-block bg-clinic-cream-card text-clinic-coffee-dark text-xs font-semibold px-3 py-1 rounded-lg mb-2">
            {aboutBadge}
          </span>

          <h2 className="text-xl sm:text-3xl font-bold text-clinic-coffee-dark mb-4 leading-tight">
            {aboutTitle}
          </h2>

          <p className="text-xs sm:text-base text-clinic-coffee-light leading-relaxed font-light mb-6 text-justify">
            {aboutBio}
          </p>

          <div className="grid grid-cols-3 gap-2 sm:gap-4 pt-4 border-t border-clinic-border/50 text-center">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="bg-clinic-cream-dark p-2.5 sm:p-3 rounded-xl border border-clinic-border/40"
              >
                <span className="block font-bold text-clinic-coffee-dark text-sm sm:text-lg">
                  {stat.value}
                </span>
                <span className="text-[10px] sm:text-xs text-clinic-coffee-light">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
