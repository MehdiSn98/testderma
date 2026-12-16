import React from 'react'
import Link from 'next/link'
import ThemeSwatches from './ThemeSwatches'

export default function AdminNavBanner() {
  return (
    <div className="clinic-nav-banner" dir="rtl">
      <div className="clinic-nav-banner__title">
        <span className="clinic-nav-banner__icon">🩺</span>
        <div>
          <div className="clinic-nav-banner__name">کلینیک پوست و مو</div>
          <div className="clinic-nav-banner__sub">سیستم مدیریت محتوا</div>
        </div>
      </div>

      <ThemeSwatches />

      <Link href="/" target="_blank" rel="noopener noreferrer" className="clinic-nav-banner__link">
        مشاهده وب‌سایت ↗
      </Link>
    </div>
  )
}
