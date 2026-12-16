import { Suspense } from 'react'
import ArticlesList from '@/components/articles/ArticlesList'
import { getArticles } from '@/lib/payload'

export const metadata = {
  title: 'وبلاگ و مقالات | کلینیک پوست و مو',
  description: 'جدیدترین مطالب آموزشی و مقالات تخصصی پوست، مو و زیبایی.',
}

export default async function ArticlesPage() {
  const articles = await getArticles()

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 sm:py-14">
      <div className="text-center mb-10">
        <h1 className="text-2xl sm:text-3xl font-bold text-clinic-coffee-dark mb-3 break-words">
          وبلاگ و مقالات تخصصی
        </h1>
        <p className="text-xs sm:text-sm text-clinic-coffee-light max-w-md mx-auto break-words">
          جدیدترین یادداشت‌ها، مطالب علمی و نکات مراقبت از پوست، مو و زیبایی.
        </p>
      </div>

      <Suspense fallback={null}>
        <ArticlesList articles={articles} />
      </Suspense>
    </div>
  )
}
