'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function NavLink({ href, children, onClick, isMobile = false }) {
  const pathname = usePathname()
  
  // شرط هوشمند برای تشخیص صفحه یا بخش‌های داخلی (#)
  const active = href.startsWith('#')
    ? false // برای هش‌ها مدیریت اکتیو بودن با اسکرول انجام میشه
    : href === '/' 
      ? pathname === '/' 
      : pathname.startsWith(href)

  // استایل‌های مشترک
  const mobileStyles = `block py-3 px-4 rounded-xl font-medium text-sm transition-all duration-200 text-center mx-auto ${
    active
      ? 'text-clinic-coffee-dark font-bold bg-clinic-cream-card scale-[1.02]'
      : 'text-clinic-coffee hover:text-clinic-coffee-dark hover:bg-clinic-cream-dark hover:scale-[1.01]'
  }`

  const desktopStyles = `relative px-3 py-2 rounded-xl transition-all duration-300 group overflow-hidden ${
    active
      ? 'text-clinic-coffee-dark font-bold bg-clinic-cream-card/60 shadow-sm'
      : 'text-clinic-coffee hover:text-clinic-coffee-dark hover:bg-clinic-cream-dark/70'
  }`

  return (
    <Link
      href={href}
      onClick={onClick}
      className={isMobile ? mobileStyles : desktopStyles}
    >
      <span className="relative z-10">{children}</span>
      {!isMobile && (
        <span
          className={`absolute bottom-0 right-0 h-0.5 bg-clinic-coffee-dark transition-all duration-300 ${
            active ? 'w-full' : 'w-0 group-hover:w-full'
          }`}
        />
      )}
    </Link>
  )
}
