export const NOBAT_URL = 'https://nobat.it/doctor' // آدرس پروفایل دکتر

export const NAV_LINKS = [
  { name: 'صفحه اصلی', href: '/' },
  { name: 'خدمات درمانی و زیبایی', href: '/services' },
  // { name: 'گالری', href: '/gallery' }, // فعلاً غیرفعال - فایل‌ها حفظ شده‌اند
  { name: 'وبلاگ و مقالات', href: '/articles' },
  { name: 'تماس با ما', href: '/contact' },
]

export const FOOTER_QUICK_LINKS = [
  { name: 'خدمات زیبایی و درمانی', href: '/services', isExternal: false },
  // { name: 'گالری', href: '/gallery', isExternal: false }, // فعلاً غیرفعال
  { name: 'وبلاگ و مقالات', href: '/articles', isExternal: false },
  { name: 'تماس با ما', href: '/contact', isExternal: false },
  { name: 'ثبت نوبت اینترنتی', href: NOBAT_URL, isExternal: true },
]
