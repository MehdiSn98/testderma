import { Suspense } from 'react'
import BeforeAfterGallery from '@/components/gallery/BeforeAfterGallery'
import { getGalleryItems } from '@/lib/payload'

export const metadata = {
  title: 'گالری نتایج و نمونه‌کارها | کلینیک زیبایی',
  description: 'مشاهده تصاویر قبل و بعد از خدمات زیبایی، فیلر، بوتاکس و لیفت کلینیک.',
}

export default async function GalleryPage() {
  const items = await getGalleryItems()

  return (
    <main className="min-h-screen">
      <Suspense fallback={null}>
        <BeforeAfterGallery items={items} />
      </Suspense>
    </main>
  )
}
