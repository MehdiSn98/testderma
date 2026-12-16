'use client'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import ImageWithSkeleton from '@/components/common/ImageWithSkeleton'
import Pagination from '@/components/common/Pagination'
import { useScrollReveal } from '@/hooks/useScrollReveal'

const CATEGORY_LABELS = {
  education: 'آموزش پوستی',
  news: 'اخبار و مقالات',
  care: 'مراقبت‌های زیبایی',
}

export default function ArticlesList({ articles }) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const currentPage = Math.max(1, Number(searchParams.get('page')) || 1)
  const itemsPerPage = 6
  const [cardsRef, isVisible] = useScrollReveal(0.05)

  const totalPages = Math.ceil(articles.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const currentArticles = articles.slice(startIndex, startIndex + itemsPerPage)

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages || newPage === currentPage) return

    const params = new URLSearchParams(searchParams.toString())
    params.set('page', newPage.toString())

    router.push(`?${params.toString()}`, { scroll: false })

    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur()
    }

    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }, 10)
  }

  return (
    <>
      <div key={currentPage} ref={cardsRef} className="flex flex-col gap-4">
        {currentArticles.map((article, index) => (
          <article
            key={article.id}
            style={{
              transitionDelay: `${Math.min(index * 25, 100)}ms`,
              willChange: 'transform, opacity',
            }}
            className={`bg-clinic-cream-hover/40 hover:bg-clinic-cream-dark/70 border border-clinic-border rounded-2xl p-3 sm:p-4 flex items-center gap-3 sm:gap-5 shadow-sm hover:shadow-md transition-all duration-300 ease-out overflow-hidden ${
              isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-2 pointer-events-none'
            }`}
          >
            {/* عکس کوچک سمت راست */}
            <div className="relative w-24 h-20 sm:w-40 sm:h-28 flex-shrink-0 rounded-xl overflow-hidden border border-clinic-border bg-clinic-cream-light">
              <ImageWithSkeleton
                src={article.thumbnail}
                alt={article.title}
                fill
                priority={index === 0}
                sizes="(max-width: 640px) 96px, 160px"
                className="object-cover"
              />
            </div>

            {/* جزئیات سمت چپ */}
            <div className="flex flex-col justify-between flex-grow min-w-0 h-full">
              <div>
                <div className="flex items-center gap-2 text-[10px] sm:text-xs text-clinic-coffee-light mb-1">
                  <span>{article.date}</span>
                  <span>•</span>
                  <span className="font-medium text-clinic-coffee-dark">
                    {CATEGORY_LABELS[article.category] || 'مقاله تخصصی'}
                  </span>
                </div>

                <h2 className="text-xs sm:text-base font-bold text-clinic-coffee-dark line-clamp-2 sm:line-clamp-1 leading-snug sm:leading-normal break-words mb-1">
                  {article.title}
                </h2>

                <p className="hidden sm:block text-xs text-clinic-coffee-light line-clamp-1 break-words mb-2">
                  {article.excerpt}
                </p>
              </div>

              <div className="flex justify-end mt-1">
                <Link
                  href={`/articles/${article.slug}`}
                  className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xl text-[10px] sm:text-xs font-semibold bg-clinic-coffee-dark text-clinic-cream-light hover:bg-clinic-coffee-deep transition-colors whitespace-nowrap shadow-sm"
                >
                  مطالعه مطلب
                  <span className="text-[10px] sm:text-xs">←</span>
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </>
  )
}
