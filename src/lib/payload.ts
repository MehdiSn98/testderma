import { getPayload } from 'payload'
import config from '@payload-config'
import { servicesSlides } from '@/data/services'
import { articlesData } from '@/data/articles'
import { beforeAfterData } from '@/data/beforeAfter'
import { features as defaultFeatures } from '@/data/features'
import { NOBAT_URL } from '@/constants/navigation'

type MediaLike = string | { url?: string | null } | null | undefined

function getMediaUrl(media: MediaLike, fallback = ''): string {
  if (!media) return fallback
  if (typeof media === 'string') return media
  if (typeof media === 'object' && media.url) return media.url
  return fallback
}

function isPostgresConfigured(): boolean {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL || ''
  return url.startsWith('postgres://') || url.startsWith('postgresql://')
}

async function getPayloadClient() {
  if (!isPostgresConfigured()) {
    return null
  }
  return getPayload({ config })
}

export const defaultSiteSettings = {
  theme: 'cream-coffee',
  clinicName: 'دکتر متخصص پوست و مو',
  clinicSubtitle: 'متخصص پوست و مو - آبادان',
  footerTitle: 'مطب تخصصی پوست و مو - آبادان',
  footerDescription:
    'ارائه جدیدترین خدمات درمانی و زیبایی پوست، مو و لیزر در آبادان با بهره‌گیری از پیشرفته‌ترین تجهیزات روز دنیا و کادر مجرب.',
  copyrightText:
    'تمامی حقوق مادی و معنوی این وب‌سایت متعلق به مطب تخصصی پوست و مو می‌باشد.',
  nobatUrl: NOBAT_URL,
  nobatButtonText: 'ثبت نوبت اینترنتی',
  phone: '0916-635-3599',
  phoneHref: '09166353599',
  address:
    'آبادان، خیابان امیری، خیابان شهریار (پرویزی سابق)، ساختمان آفرینش، روبه روی داروخانه ظرافت فرد، طبقه دوم',
  workingHours: 'شنبه تا پنجشنبه: ۱۵:۰۰ الی ۲۰:۰۰',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=30.333715,48.2878604&hl=fa&z=17&output=embed',
  instagramUrl: 'https://instagram.com',
  whatsappUrl: 'https://wa.me/989120000000',
  telegramUrl: 'https://t.me',
  defaultServiceImage: '/images/laser-hand.webp',
  defaultArticleImage: '/images/clean.webp',
  loaderPosterImage: '/images/logo-closed.webp',
}

export const defaultHomePageData = {
  features: defaultFeatures,
  ctaBadge: 'مشاوره و نوبت‌دهی',
  ctaTitle: 'جهت دریافت نوبت و مشاوره تماس بگیرید',
  ctaSubtitle: 'شنبه تا پنجشنبه، ۱۵:۰۰ الی ۲۰:۰۰',
  aboutBadge: 'آشنایی با پزشک',
  doctorBadge: 'متخصص پوست و مو',
  aboutTitle: 'درباره پزشک متخصص',
  aboutBio:
    'متخصص پوست، مو، زیبایی و لیزر با سال‌ها تجربه در درمان بیماری‌های پوستی و اجرای متدهای نوین جوانسازی. هدف ما ارائه خدمات تشخیصی و درمانی مبتنی بر مدرن‌ترین استانداردهای پزشکی روز دنیا، در محیطی کاملاً ایمن، استریل و آرام برای شما عزیزان است.',
  doctorImage: '/images/doctor-portrait.webp',
  stats: [
    { value: '+۱۰', label: 'سال تجربه' },
    { value: '+۵۰۰۰', label: 'مراجعین رضایتمند' },
    { value: '۱۰۰٪', label: 'تجهیزات اورجینال' },
  ],
}

export async function getSiteSettings() {
  try {
    const payload = await getPayloadClient()
    if (!payload) return defaultSiteSettings
    const doc = await payload.findGlobal({ slug: 'site-settings', depth: 1 })
    return {
      theme: doc.theme || defaultSiteSettings.theme,
      clinicName: doc.clinicName || defaultSiteSettings.clinicName,
      clinicSubtitle: doc.clinicSubtitle || defaultSiteSettings.clinicSubtitle,
      footerTitle: doc.footerTitle || defaultSiteSettings.footerTitle,
      footerDescription: doc.footerDescription || defaultSiteSettings.footerDescription,
      copyrightText: doc.copyrightText || defaultSiteSettings.copyrightText,
      nobatUrl: doc.nobatUrl || defaultSiteSettings.nobatUrl,
      nobatButtonText: doc.nobatButtonText || defaultSiteSettings.nobatButtonText,
      phone: doc.phone || defaultSiteSettings.phone,
      phoneHref: doc.phoneHref || defaultSiteSettings.phoneHref,
      address: doc.address || defaultSiteSettings.address,
      workingHours: doc.workingHours || defaultSiteSettings.workingHours,
      googleMapsEmbedUrl: doc.googleMapsEmbedUrl || defaultSiteSettings.googleMapsEmbedUrl,
      instagramUrl: doc.instagramUrl || defaultSiteSettings.instagramUrl,
      whatsappUrl: doc.whatsappUrl || defaultSiteSettings.whatsappUrl,
      telegramUrl: doc.telegramUrl || defaultSiteSettings.telegramUrl,
      defaultServiceImage: getMediaUrl(
        doc.defaultServiceImage as MediaLike,
        defaultSiteSettings.defaultServiceImage,
      ),
      defaultArticleImage: getMediaUrl(
        doc.defaultArticleImage as MediaLike,
        defaultSiteSettings.defaultArticleImage,
      ),
      loaderPosterImage: getMediaUrl(
        doc.loaderPosterImage as MediaLike,
        defaultSiteSettings.loaderPosterImage,
      ),
    }
  } catch {
    return defaultSiteSettings
  }
}

export async function getHomePageData() {
  try {
    const payload = await getPayloadClient()
    if (!payload) return defaultHomePageData
    const doc = await payload.findGlobal({ slug: 'home-page', depth: 1 })
    const features =
      Array.isArray(doc.features) && doc.features.length > 0
        ? doc.features.map((item, idx) => ({
            id: item.id || idx + 1,
            icon: item.icon || '✨',
            title: item.title,
            description: item.description,
          }))
        : defaultHomePageData.features

    const stats =
      Array.isArray(doc.stats) && doc.stats.length > 0
        ? doc.stats.map((s) => ({ value: s.value, label: s.label }))
        : defaultHomePageData.stats

    return {
      features,
      ctaBadge: doc.ctaBadge || defaultHomePageData.ctaBadge,
      ctaTitle: doc.ctaTitle || defaultHomePageData.ctaTitle,
      ctaSubtitle: doc.ctaSubtitle || defaultHomePageData.ctaSubtitle,
      aboutBadge: doc.aboutBadge || defaultHomePageData.aboutBadge,
      doctorBadge: doc.doctorBadge || defaultHomePageData.doctorBadge,
      aboutTitle: doc.aboutTitle || defaultHomePageData.aboutTitle,
      aboutBio: doc.aboutBio || defaultHomePageData.aboutBio,
      doctorImage: getMediaUrl(doc.doctorImage as MediaLike, defaultHomePageData.doctorImage),
      stats,
    }
  } catch {
    return defaultHomePageData
  }
}

export async function getServices() {
  try {
    const payload = await getPayloadClient()
    if (!payload) return servicesSlides
    const res = await payload.find({
      collection: 'services',
      sort: 'order',
      limit: 50,
      depth: 1,
    })

    if (!res.docs || res.docs.length === 0) {
      return servicesSlides
    }

    const settings = await getSiteSettings()

    return res.docs.map((doc) => {
      const mainImg = getMediaUrl(doc.image as MediaLike, settings.defaultServiceImage)
      const extraImgs = Array.isArray(doc.gallery)
        ? doc.gallery
            .map((g) => getMediaUrl(g.image as MediaLike))
            .filter(Boolean)
        : []
      const images = [mainImg, ...extraImgs].filter(Boolean)

      return {
        id: doc.id,
        fromCms: true,
        slug: doc.slug,
        title: doc.title,
        description: doc.description,
        badge: doc.badge || 'خدمات کلینیک',
        fullDetails: doc.fullDetails || '',
        aftercare: doc.aftercare || '',
        showInHero: doc.showInHero !== false,
        images,
        link: `/services#${doc.slug}`,
      }
    })
  } catch {
    return servicesSlides
  }
}

export async function getHeroServices() {
  const all = await getServices()
  const hero = all.filter((s) => (s as { showInHero?: boolean }).showInHero !== false)
  return hero.length > 0 ? hero : all
}

export async function getGalleryItems() {
  try {
    const payload = await getPayloadClient()
    if (!payload) return beforeAfterData
    const res = await payload.find({
      collection: 'gallery',
      sort: '-date',
      limit: 100,
      depth: 1,
    })

    if (!res.docs || res.docs.length === 0) {
      return beforeAfterData
    }

    const settings = await getSiteSettings()

    return res.docs.map((doc) => {
      const afterImg = getMediaUrl(
        doc.afterImage as MediaLike,
        settings.defaultServiceImage,
      )
      const beforeImg = getMediaUrl(doc.beforeImage as MediaLike, afterImg)

      return {
        id: doc.id,
        title: doc.title,
        doctor: doc.doctor || 'دکتر متخصص پوست و مو',
        date: doc.date || doc.createdAt || new Date().toISOString(),
        isBeforeAfter: doc.isBeforeAfter !== false,
        beforeImage: beforeImg,
        afterImage: afterImg,
        description: doc.description || '',
      }
    })
  } catch {
    return beforeAfterData
  }
}

export async function getArticles() {
  const blogFallback = articlesData
    .filter((item) => item.type !== 'video')
    .map((item) => ({
      ...item,
      category: 'education',
    }))

  try {
    const payload = await getPayloadClient()
    if (!payload) return blogFallback
    const res = await payload.find({
      collection: 'posts',
      where: {
        and: [
          {
            status: {
              equals: 'published',
            },
          },
          {
            type: {
              not_equals: 'video',
            },
          },
        ],
      },
      sort: '-createdAt',
      limit: 100,
      depth: 1,
    })

    if (!res.docs || res.docs.length === 0) {
      return blogFallback
    }

    const settings = await getSiteSettings()

    return res.docs.map((doc) => ({
      id: doc.id,
      slug: doc.slug,
      title: doc.title,
      excerpt: doc.excerpt,
      category: doc.category || 'education',
      thumbnail: getMediaUrl(doc.coverImage as MediaLike, settings.defaultArticleImage),
      date: doc.publishedDate || new Date(doc.createdAt).toLocaleDateString('fa-IR'),
      type: doc.type || 'article',
      videoUrl: doc.videoUrl || '',
      content: doc.content,
    }))
  } catch {
    return blogFallback
  }
}

export async function getArticleBySlug(slug: string) {
  try {
    const payload = await getPayloadClient()
    if (payload) {
      const res = await payload.find({
        collection: 'posts',
        where: {
          slug: {
            equals: slug,
          },
        },
        limit: 1,
        depth: 1,
      })

      const doc = res.docs?.[0]
      if (doc) {
        const settings = await getSiteSettings()
        return {
          id: doc.id,
          slug: doc.slug,
          title: doc.title,
          excerpt: doc.excerpt,
          category: doc.category || 'education',
          thumbnail: getMediaUrl(doc.coverImage as MediaLike, settings.defaultArticleImage),
          date: doc.publishedDate || new Date(doc.createdAt).toLocaleDateString('fa-IR'),
          type: doc.type || 'article',
          videoUrl: doc.videoUrl || '',
          content: doc.content,
        }
      }
    }
  } catch {
    // Fallback to static articles
  }

  const found = articlesData.find((item) => item.slug === slug && item.type !== 'video')
  return found ? { ...found, category: 'education' } : null
}
