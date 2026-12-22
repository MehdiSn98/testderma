import Link from 'next/link'
import { notFound } from 'next/navigation'
import { RichText } from '@payloadcms/richtext-lexical/react'
import ImageWithSkeleton from '@/components/common/ImageWithSkeleton'
import { getArticleBySlug } from '@/lib/payload'

export async function generateMetadata({ params }) {
  const { slug } = await params
  const article = await getArticleBySlug(slug)

  if (!article) return { title: 'مقاله پیدا نشد' }

  return {
    title: `${article.title} | کلینیک زیبایی`,
    description: article.excerpt,
  }
}

export default async function ArticleDetailPage({ params }) {
  const { slug } = await params
  const article = await getArticleBySlug(slug)

  if (!article) {
    notFound()
  }

  const isLexicalContent =
    article.content && typeof article.content === 'object' && 'root' in article.content

  const categoryLabels = {
    education: 'آموزش پوستی',
    news: 'اخبار و مقالات',
    care: 'مراقبت‌های زیبایی',
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <article className="bg-clinic-cream-light border border-clinic-border/50 rounded-3xl p-5 sm:p-8 shadow-clinic-card">
        {/* هدر مقاله */}
        <div className="mb-6 text-center md:text-right">
          <div className="inline-flex items-center gap-2 text-xs text-clinic-coffee-light mb-3 px-3.5 py-1 rounded-full bg-clinic-cream-card/70 border border-clinic-border/50">
            <span>{article.date}</span>
            <span>•</span>
            <span className="font-semibold text-clinic-coffee-dark">
              {categoryLabels[article.category] || 'مطلب وبلاگ'}
            </span>
          </div>
          <h1 className="text-xl sm:text-3xl font-bold text-clinic-coffee-dark leading-snug sm:leading-relaxed break-words">
            {article.title}
          </h1>
        </div>

        {/* بخش ویدیو یا تصویر اصلی */}
        {article.type === 'video' && article.videoUrl ? (
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-clinic-border mb-8 bg-black shadow-md">
            <iframe
              src={article.videoUrl}
              className="w-full h-full"
              allowFullScreen
              title={article.title}
            ></iframe>
          </div>
        ) : (
          <div className="relative w-full h-64 sm:h-96 md:h-[460px] rounded-2xl overflow-hidden border border-clinic-border mb-8 shadow-sm">
            <ImageWithSkeleton
              src={article.thumbnail}
              alt={article.title}
              fill
              sizes="(max-width: 768px) 100vw, 1152px"
              className="object-cover"
              priority
            />
          </div>
        )}

        {/* خلاصه مقاله */}
        <div className="p-4 sm:p-5 rounded-2xl bg-clinic-cream-dark/60 border border-clinic-border/60 mb-6 text-xs sm:text-sm text-clinic-coffee-dark font-medium leading-relaxed text-center md:text-right">
          {article.excerpt}
        </div>

        {/* محتوای اصلی مقاله */}
        <div className="bg-clinic-cream-dark/35 border border-clinic-border/40 rounded-2xl p-4 sm:p-6 mb-8">
          {isLexicalContent ? (
            <div className="max-w-none text-clinic-coffee-light text-xs sm:text-sm leading-7 sm:leading-8 space-y-3 break-words text-center md:text-justify [&_h2]:text-sm sm:[&_h2]:text-base [&_h2]:font-bold [&_h2]:text-clinic-coffee-dark [&_h2]:bg-clinic-cream-card/50 [&_h2]:border [&_h2]:border-clinic-border/50 [&_h2]:rounded-xl [&_h2]:px-3.5 [&_h2]:py-2 [&_h2]:mt-5 [&_h2:first-child]:mt-0 [&_h2]:mb-2 [&_h2]:text-center md:[&_h2]:text-right md:[&_h2]:border-r-4 md:[&_h2]:border-r-clinic-coffee-dark">
              <RichText data={article.content} />
            </div>
          ) : (
            <div
              className="max-w-none text-clinic-coffee-light text-xs sm:text-sm leading-7 sm:leading-8 space-y-3 break-words text-center md:text-justify [&_h2]:text-sm sm:[&_h2]:text-base [&_h2]:font-bold [&_h2]:text-clinic-coffee-dark [&_h2]:bg-clinic-cream-card/50 [&_h2]:border [&_h2]:border-clinic-border/50 [&_h2]:rounded-xl [&_h2]:px-3.5 [&_h2]:py-2 [&_h2]:mt-5 [&_h2:first-child]:mt-0 [&_h2]:mb-2 [&_h2]:text-center md:[&_h2]:text-right md:[&_h2]:border-r-4 md:[&_h2]:border-r-clinic-coffee-dark"
              dangerouslySetInnerHTML={{ __html: String(article.content || '') }}
            />
          )}
        </div>

        {/* دکمه بازگشت به لیست مقالات */}
        <div className="pt-6 border-t border-clinic-border flex justify-center">
          <Link
            href="/articles"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-clinic-coffee-dark text-clinic-cream-light hover:bg-clinic-coffee-deep text-xs sm:text-sm font-semibold transition-all duration-200 shadow-sm hover:shadow"
          >
            بازگشت به لیست مقالات
          </Link>
        </div>
      </article>
    </div>
  )
}
