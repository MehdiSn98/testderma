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
    <div className="max-w-3xl mx-auto px-4 py-10 sm:py-14">
      <article className="bg-clinic-cream-light border border-clinic-border rounded-3xl p-5 sm:p-8 shadow-clinic-card">
        {/* هدر مقاله */}
        <div className="mb-6">
          <div className="flex items-center gap-2 text-xs text-clinic-coffee-light mb-2">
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
          <div className="relative w-full h-64 sm:h-96 rounded-2xl overflow-hidden border border-clinic-border mb-8 shadow-sm">
            <ImageWithSkeleton
              src={article.thumbnail}
              alt={article.title}
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
              priority
            />
          </div>
        )}

        {/* خلاصه مقاله */}
        <div className="p-4 rounded-2xl bg-clinic-cream-dark/60 border border-clinic-border mb-6 text-xs sm:text-sm text-clinic-coffee-dark font-medium leading-relaxed">
          {article.excerpt}
        </div>

        {/* محتوای اصلی مقاله */}
        {isLexicalContent ? (
          <div className="max-w-none text-clinic-coffee-light text-sm sm:text-base leading-8 space-y-3 break-words mb-10 [&_h2]:text-base sm:[&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-clinic-coffee-dark [&_h2]:pt-4 [&_h2]:pb-1 [&_p]:text-justify">
            <RichText data={article.content} />
          </div>
        ) : (
          <div
            className="max-w-none text-clinic-coffee-light text-sm sm:text-base leading-8 space-y-3 break-words mb-10 [&_h2]:text-base sm:[&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-clinic-coffee-dark [&_h2]:pt-4 [&_h2]:pb-1 [&_p]:text-justify"
            dangerouslySetInnerHTML={{ __html: String(article.content || '') }}
          />
        )}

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
