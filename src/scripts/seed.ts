import 'dotenv/config'
import fs from 'fs'
import path from 'path'
import { getPayload } from 'payload'
import config from '../payload.config'
import { servicesSlides } from '../data/services'
import { articlesData } from '../data/articles'
import { beforeAfterData } from '../data/beforeAfter'
import { features as defaultFeatures } from '../data/features'

function toLexicalParagraphs(htmlText: string) {
  const plain = htmlText
    .replace(/<[^>]+>/g, '\n')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)

  return {
    root: {
      type: 'root',
      format: '' as const,
      indent: 0,
      version: 1,
      direction: 'rtl' as const,
      children: plain.map((text) => ({
        type: 'paragraph',
        format: '' as const,
        indent: 0,
        version: 1,
        direction: 'rtl' as const,
        textFormat: 0,
        textStyle: '',
        children: [
          {
            detail: 0,
            format: 0,
            mode: 'normal' as const,
            style: '',
            text,
            type: 'text',
            version: 1,
          },
        ],
      })),
    },
  }
}

async function ensureMedia(payload: Awaited<ReturnType<typeof getPayload>>, relPath: string, alt: string) {
  const filename = path.basename(relPath)
  const existing = await payload.find({
    collection: 'media',
    where: { filename: { equals: filename } },
    limit: 1,
  })
  if (existing.docs[0]) {
    return existing.docs[0].id
  }

  const fullPath = path.resolve(process.cwd(), 'public', relPath.replace(/^\//, ''))
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing local asset: ${fullPath}`)
  }

  const created = await payload.create({
    collection: 'media',
    data: { alt },
    filePath: fullPath,
  })
  return created.id
}

async function ensureMediaFromUrl(
  payload: Awaited<ReturnType<typeof getPayload>>,
  url: string,
  filename: string,
  alt: string,
  fallbackId: number | string,
) {
  const existing = await payload.find({
    collection: 'media',
    where: { filename: { equals: filename } },
    limit: 1,
  })
  if (existing.docs[0]) {
    return existing.docs[0].id
  }

  try {
    const res = await fetch(url)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const arrayBuffer = await res.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)
    const contentType = res.headers.get('content-type') || 'image/jpeg'

    const created = await payload.create({
      collection: 'media',
      data: { alt },
      file: {
        data: buffer,
        mimetype: contentType,
        name: filename,
        size: buffer.length,
      },
    })
    return created.id
  } catch (err) {
    console.warn(`Could not fetch ${url}, using fallback media:`, err)
    return fallbackId
  }
}

async function seed() {
  const dbUrl = process.env.DATABASE_URL || process.env.POSTGRES_URL || ''
  if (!dbUrl.startsWith('postgres://') && !dbUrl.startsWith('postgresql://')) {
    console.error('DATABASE_URL (Postgres) is not configured in .env. Aborting seed.')
    process.exit(1)
  }

  const payload = await getPayload({ config })
  console.log('Connected to Payload. Seeding media and content...')

  // 1. Upload all clinic images to Payload Media
  const mediaIds: Record<string, number | string> = {}
  const imagePaths = [
    '/images/laser-hand.webp',
    '/images/laser2.webp',
    '/images/laser3.webp',
    '/images/bootox.webp',
    '/images/clean.webp',
    '/images/prp.webp',
    '/images/biopsy2.webp',
    '/images/logo-closed.webp',
    '/images/logo-open.webp',
  ]

  for (const imgPath of imagePaths) {
    mediaIds[imgPath] = await ensureMedia(payload, imgPath, path.basename(imgPath, '.webp'))
  }

  // 2. Seed Services
  for (let i = 0; i < servicesSlides.length; i++) {
    const item = servicesSlides[i]
    const existing = await payload.find({
      collection: 'services',
      where: { slug: { equals: item.slug } },
      limit: 1,
    })
    if (existing.docs.length > 0) continue

    const rawImgs = (item.images || item.image || ['/images/laser-hand.webp']) as string[]
    const uniqueImgs = Array.from(new Set(rawImgs))
    const mainId = mediaIds[uniqueImgs[0]] || mediaIds['/images/laser-hand.webp']
    const galleryIds = uniqueImgs.slice(1).map((p) => ({ image: mediaIds[p] })).filter((g) => Boolean(g.image))

    await payload.create({
      collection: 'services',
      data: {
        title: item.title,
        slug: item.slug,
        badge: item.badge,
        description: item.description,
        fullDetails: item.fullDetails,
        image: mainId as number,
        gallery: galleryIds as { image: number }[],
        showInHero: true,
        order: i + 1,
      },
    })
  }

  // 3. Seed Blog Posts (text articles)
  const blogPosts = articlesData.filter((a) => a.type !== 'video')
  for (const post of blogPosts) {
    const existing = await payload.find({
      collection: 'posts',
      where: { slug: { equals: post.slug } },
      limit: 1,
    })
    if (existing.docs.length > 0) continue

    const coverId = post.thumbnail
      ? await ensureMediaFromUrl(
          payload,
          post.thumbnail,
          `article-${post.slug}.jpg`,
          post.title,
          mediaIds['/images/clean.webp'],
        )
      : mediaIds['/images/clean.webp']

    await payload.create({
      collection: 'posts',
      data: {
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        coverImage: coverId as number,
        content: toLexicalParagraphs(post.content),
        type: 'article',
        category: 'education',
        publishedDate: post.date,
        status: 'published',
      },
    })
  }

  // 4. Seed Gallery (Before & After)
  for (const item of beforeAfterData) {
    const existing = await payload.find({
      collection: 'gallery',
      where: { title: { equals: item.title } },
      limit: 1,
    })
    if (existing.docs.length > 0) continue

    const beforeId = await ensureMediaFromUrl(
      payload,
      item.beforeImage,
      `gallery-${item.id}-before.jpg`,
      `${item.title} - قبل از درمان`,
      mediaIds['/images/laser-hand.webp'],
    )
    const afterId = await ensureMediaFromUrl(
      payload,
      item.afterImage,
      `gallery-${item.id}-after.jpg`,
      `${item.title} - بعد از درمان`,
      mediaIds['/images/laser-hand.webp'],
    )

    await payload.create({
      collection: 'gallery',
      data: {
        title: item.title,
        doctor: item.doctor,
        date: item.date,
        isBeforeAfter: true,
        beforeImage: beforeId as number,
        afterImage: afterId as number,
        description: item.description,
      },
    })
  }

  // 4. Seed Globals
  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      defaultServiceImage: mediaIds['/images/laser-hand.webp'] as number,
      defaultArticleImage: mediaIds['/images/clean.webp'] as number,
      loaderPosterImage: mediaIds['/images/logo-closed.webp'] as number,
    },
  })

  await payload.updateGlobal({
    slug: 'home-page',
    data: {
      features: defaultFeatures.map((f) => ({
        icon: f.icon,
        title: f.title,
        description: f.description,
      })),
    },
  })

  console.log('Seed completed successfully.')
  process.exit(0)
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})
