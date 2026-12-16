import SocialLinks from './SocialLinks'
import { FOOTER_QUICK_LINKS } from '@/constants/navigation'

export default function Footer({ settings }) {
  const footerTitle = settings?.footerTitle || 'مطب تخصصی پوست و مو'
  const footerDescription =
    settings?.footerDescription ||
    'ارائه جدیدترین خدمات درمانی و زیبایی پوست، مو و لیزر با بهره‌گیری از پیشرفته‌ترین تجهیزات روز دنیا و کادر مجرب.'
  const address =
    settings?.address ||
    'خیابان امیری، خیابان شهریار (پرویزی سابق)، ساختمان آفرینش، روبه روی داروخانه ظرافت فرد، طبقه دوم'
  const phone = settings?.phone || '0916-635-3599'
  const phoneHref = settings?.phoneHref || '09166353599'
  const workingHours = settings?.workingHours || 'شنبه تا پنجشنبه: ۱۵:۰۰ الی ۲۰:۰۰'
  const copyrightText =
    settings?.copyrightText ||
    'تمامی حقوق مادی و معنوی این وب‌سایت متعلق به مطب تخصصی پوست و مو می‌باشد.'

  const quickLinks = FOOTER_QUICK_LINKS.map((link) =>
    link.isExternal && settings?.nobatUrl
      ? { ...link, href: settings.nobatUrl, name: settings.nobatButtonText || link.name }
      : link,
  )

  return (
    <footer className="bg-gradient-to-b from-clinic-coffee-dark via-clinic-coffee-darker to-clinic-coffee-darkest text-clinic-cream-light pt-12 pb-8 px-4 border-t border-clinic-gold/20 m-0 relative overflow-hidden">
      {/* هاله‌های پس‌زمینه */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-clinic-cream/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-clinic-coffee-light/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 text-center md:text-right relative z-10">
        {/* ستون ۱ */}
        <div className="flex flex-col items-center md:items-start">
          <h3 className="text-white text-lg font-bold mb-3 flex items-center gap-2 justify-center md:justify-start">
            <span className="animate-bounce">🩺</span>
            {footerTitle}
          </h3>

          <p className="text-xs sm:text-sm text-clinic-cream-light/80 leading-relaxed mb-4 max-w-sm md:max-w-none">
            {footerDescription}
          </p>

          <SocialLinks settings={settings} />
        </div>

        {/* ستون ۲ */}
        <div className="md:pr-8">
          <h4 className="text-white text-base font-bold mb-3">دسترسی سریع</h4>

          <ul className="space-y-2 text-xs sm:text-sm text-clinic-cream-light/90">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  target={link.isExternal ? '_blank' : undefined}
                  rel={link.isExternal ? 'noopener noreferrer' : undefined}
                  className="inline-block py-1 hover:text-clinic-gold transition-all duration-300 hover:-translate-x-1.5"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* ستون ۳ */}
        <div className="flex flex-col items-center md:items-start">
          <h4 className="text-white text-base font-bold mb-3">ارتباط با مطب</h4>

          <ul className="space-y-4 md:space-y-2.5 text-xs sm:text-sm text-clinic-cream-light/80 text-center md:text-right">
            <li className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-1.5 md:gap-2 group">
              <span className="text-clinic-gold text-lg md:text-base shrink-0 group-hover:scale-125 transition-transform">
                📍
              </span>
              <span>{address}</span>
            </li>

            <li className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-1.5 md:gap-2 group">
              <span className="text-clinic-gold text-lg md:text-base shrink-0 group-hover:scale-125 transition-transform">
                📞
              </span>

              <a
                href={`tel:${phoneHref}`}
                className="hover:text-clinic-gold font-mono text-sm transition-colors"
                dir="ltr"
              >
                {phone}
              </a>
            </li>

            <li className="flex flex-col md:flex-row items-center justify-center md:justify-start gap-1.5 md:gap-2 group">
              <span className="text-clinic-gold text-lg md:text-base shrink-0 group-hover:scale-125 transition-transform">
                🕒
              </span>

              <span>{workingHours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="pt-6 border-t border-clinic-gold/10 text-center text-[11px] sm:text-xs text-clinic-cream-light/85 relative z-10 space-y-1.5">
        <p>{copyrightText}</p>
        <p dir="ltr" className="text-[11px] text-clinic-gold/80 font-medium">
          Made With ☕ By TheRedSn0w
        </p>
      </div>
    </footer>
  )
}
