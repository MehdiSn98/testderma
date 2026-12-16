'use client'

import { useState } from 'react'
import Image from 'next/image'
import { useRouter, useSearchParams } from 'next/navigation'
import { beforeAfterData } from '@/data/beforeAfter'
import BeforeAfterModal from './BeforeAfterModal'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import Pagination from '@/components/common/Pagination'

export default function BeforeAfterGallery({ items = beforeAfterData }) {
  const [selectedItem, setSelectedItem] = useState(null)
  const itemsPerPage = 6
  const router = useRouter()
  const searchParams = useSearchParams()
  const currentPage = Math.max(1, Number(searchParams.get('page')) || 1)
  const [cardsRef, isVisible] = useScrollReveal(0.05)

  const sourceData = items && items.length > 0 ? items : beforeAfterData
  const sortedData = [...sourceData].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  )

  const totalPages = Math.ceil(sortedData.length / itemsPerPage)

  const currentItems = sortedData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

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
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center mb-12 sm:mb-16">
        <h2 className="text-2xl sm:text-3xl font-bold text-clinic-coffee-dark mb-3">
          گالری نتایج درمان
        </h2>

        <p className="text-xs sm:text-sm text-clinic-coffee-light max-w-xl mx-auto">
          تغییرات واقعی مراجعه‌کنندگان کلینیک. برای مشاهده مقایسه دقیق‌تر، روی هر کارت کلیک کنید.
        </p>
      </div>

      <div ref={cardsRef} className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {currentItems.map((item, index) => (
          <GalleryCard
            key={`${currentPage}-${item.id}`}
            item={item}
            index={index}
            isVisible={isVisible}
            onClick={() => setSelectedItem(item)}
          />
        ))}
      </div>

      {/* استفاده از کامپوننت مشترک پجینیشن */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />

      {selectedItem && (
        <BeforeAfterModal
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
        />
      )}
    </section>
  )
}

function GalleryCard({ item, index, isVisible, onClick }) {
  const [showAfter, setShowAfter] = useState(false)
  
  // لود سریع و با اولویت بالا فقط برای اولین کارت بالای صفحه
  const isFirstCard = index === 0

  return (
    <div
      onClick={onClick}
      className={`group bg-clinic-cream-light rounded-2xl sm:rounded-3xl border border-clinic-border/40 overflow-hidden shadow-clinic-card hover:shadow-clinic-card-hover hover:-translate-y-1 sm:hover:scale-[1.03] transition-transform duration-300 ease-out cursor-pointer select-none flex flex-col justify-between ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-10 pointer-events-none'
      }`}
    >
      <div className="relative w-full h-48 sm:h-64 overflow-hidden bg-black/5">
        <Image
          src={showAfter ? item.afterImage : item.beforeImage}
          alt={item.title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 400px"
          priority={isFirstCard}
          loading={isFirstCard ? 'eager' : 'lazy'}
          className="object-cover pointer-events-none"
        />

        <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-black/50 backdrop-blur-md p-1 rounded-full border border-white/20 z-10">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setShowAfter(false)
            }}
            className={`text-[10px] sm:text-xs px-2.5 py-0.5 rounded-full font-medium transition-colors ${
              !showAfter
                ? 'bg-clinic-coffee-dark text-clinic-cream-light'
                : 'text-white/80 hover:text-white'
            }`}
          >
            قبل
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setShowAfter(true)
            }}
            className={`text-[10px] sm:text-xs px-2.5 py-0.5 rounded-full font-medium transition-colors ${
              showAfter
                ? 'bg-clinic-coffee-dark text-clinic-cream-light'
                : 'text-white/80 hover:text-white'
            }`}
          >
            بعد
          </button>
        </div>
      </div>

      <div className="p-3.5 sm:p-5 flex flex-col justify-between flex-1">
        <h3 className="text-xs sm:text-base font-bold text-clinic-coffee-dark line-clamp-2 leading-snug group-hover:text-clinic-coffee-medium transition-colors">
          {item.title}
        </h3>

        <span className="text-[10px] sm:text-xs text-clinic-coffee-light/80 mt-2 block">
          برای دیدن مقایسه لمس کنید ↗
        </span>
      </div>
    </div>
  )
}
