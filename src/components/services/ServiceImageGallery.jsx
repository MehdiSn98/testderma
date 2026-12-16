'use client'

import { useState, useRef } from 'react'
import ImageWithSkeleton from '@/components/common/ImageWithSkeleton'

export default function ServiceImageGallery({ images, title, badge }) {
  let imageList = []

  // استخراج عکس‌های پاس داده شده
  if (Array.isArray(images) && images.length > 0) {
    imageList = images.filter(Boolean)
  } else if (typeof images === 'string' && images.trim() !== '') {
    imageList = [images]
  }

  const [currentIndex, setCurrentIndex] = useState(0)
  const touchStartX = useRef(0)
  const touchEndX = useRef(0)

  const hasMultipleImages = imageList.length > 1

  if (imageList.length === 0) return null

  const nextSlide = () => {
    if (!hasMultipleImages) return
    setCurrentIndex((prev) => (prev === imageList.length - 1 ? 0 : prev + 1))
  }

  const prevSlide = () => {
    if (!hasMultipleImages) return
    setCurrentIndex((prev) => (prev === 0 ? imageList.length - 1 : prev - 1))
  }

  const handleTouchStart = (e) => {
    if (!hasMultipleImages) return
    touchStartX.current = e.targetTouches[0].clientX
  }

  const handleTouchMove = (e) => {
    if (!hasMultipleImages) return
    touchEndX.current = e.targetTouches[0].clientX
  }

 const handleTouchEnd = () => {
    if (!hasMultipleImages || !touchStartX.current || !touchEndX.current) return

    const distance = touchStartX.current - touchEndX.current

    // سوایپ به چپ -> قبلی | سوایپ به راست -> بعدی
    if (distance > 50) prevSlide()
    else if (distance < -50) nextSlide()

    touchStartX.current = 0
    touchEndX.current = 0
  }

  return (
    <div className="lg:col-span-5 relative w-full h-72 sm:h-88 flex flex-col items-center justify-center select-none py-2 px-4 bg-transparent">
      {/* کانتینر اصلی اسلاید - هم استایل با HeroSlider */}
      <div
        className="relative w-full max-w-[320px] sm:max-w-[380px] h-full rounded-3xl overflow-hidden isolation-isolate shadow-clinic-hero border border-clinic-border/30"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* بج (Badge) */}
        {badge && (
          <span className="absolute top-3 right-3 z-30 bg-clinic-cream-card/90 backdrop-blur-md text-clinic-coffee-dark text-xs font-semibold px-3.5 py-1 rounded-full border border-clinic-border shadow-sm">
            {badge}
          </span>
        )}

        {/* لیست عکس‌ها با انیمیشن Fade نرم دقیقاً مثل HeroSlider */}
        {imageList.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 w-full h-full transition-opacity duration-500 ease-in-out ${
              index === currentIndex
                ? 'opacity-100 z-10 pointer-events-auto'
                : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <ImageWithSkeleton
              src={typeof img === 'string' ? img : img.src || img}
              alt={`${title || 'خدمت'} - تصویر ${index + 1}`}
              fill
              className="object-cover pointer-events-none"
              sizes="(max-width: 768px) 100vw, 40vw"
              priority={index === 0}
            />
          </div>
        ))}

        {/* دکمه اسلاید قبلی */}
        {hasMultipleImages && (
          <button
            onClick={prevSlide}
            aria-label="عکس قبلی"
            className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-clinic-coffee-darkest/60 text-clinic-cream-light hover:bg-clinic-coffee-dark backdrop-blur-md border border-clinic-border/30 items-center justify-center transition-all hover:scale-105 active:scale-95"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}

        {/* دکمه اسلاید بعدی */}
        {hasMultipleImages && (
          <button
            onClick={nextSlide}
            aria-label="عکس بعدی"
            className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-clinic-coffee-darkest/60 text-clinic-cream-light hover:bg-clinic-coffee-dark backdrop-blur-md border border-clinic-border/30 items-center justify-center transition-all hover:scale-105 active:scale-95"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}

        {/* نقاط راهنما (Dots) */}
        {hasMultipleImages && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1.5">
            {imageList.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                aria-label={`برو به عکس ${index + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'w-5 bg-clinic-cream-card'
                    : 'w-1.5 bg-white/50 hover:bg-white/80'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
