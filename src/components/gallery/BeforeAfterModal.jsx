'use client'

import { useState, useRef, useEffect } from 'react'
import Image from 'next/image'

export default function BeforeAfterModal({ item, onClose }) {
  const [sliderPos, setSliderPos] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const [windowWidth, setWindowWidth] = useState(0)
  const [mobileImg, setMobileImg] = useState('before')
  const containerRef = useRef(null)
  const touchX = useRef(0)

  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const handleResize = () => setWindowWidth(window.innerWidth)
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => {
      document.body.style.overflow = 'unset'
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  if (!item) return null

  const isMobile = windowWidth < 810
  const showArrows = windowWidth >= 500 && windowWidth < 810

  const handleMove = (clientX) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = Math.max(0, Math.min(rect.width, clientX - rect.left))
    setSliderPos((x / rect.width) * 100)
  }

  // اصلاح جهت کشیدن انگشت (Swipe Direction)
  const handleTouchEnd = (e) => {
    if (!isMobile) return
    const diff = touchX.current - e.changedTouches[0].clientX
    if (Math.abs(diff) > 50) setMobileImg(diff > 0 ? 'before' : 'after')
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative z-10 w-full max-w-3xl bg-clinic-cream-light rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-clinic-border/40 flex flex-col max-h-[90vh]">
        {/* HEADER */}
        <div className="p-3 sm:p-5 border-b border-clinic-border/30 flex items-center justify-between bg-clinic-cream-card/50 shrink-0">
          <div>
            <h3 className="text-sm sm:text-xl font-bold text-clinic-coffee-dark truncate">{item.title}</h3>
            <p className="text-[10px] sm:text-xs text-clinic-coffee-light mt-0.5">پزشک معالج: {item.doctor}</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-clinic-cream-card hover:bg-clinic-coffee-dark text-clinic-coffee-dark hover:text-clinic-cream-light transition-colors border border-clinic-border/40"
          >
            ✕
          </button>
        </div>

        {/* IMAGE SLIDER */}
        <div
          ref={containerRef}
          onMouseMove={(e) => isDragging && !isMobile && handleMove(e.clientX)}
          onMouseUp={() => setIsDragging(false)}
          onMouseLeave={() => setIsDragging(false)}
          onTouchStart={(e) => isMobile && (touchX.current = e.touches[0].clientX)}
          onTouchEnd={handleTouchEnd}
          className="relative w-full h-[50vh] min-h-[300px] sm:h-96 bg-black select-none overflow-hidden"
        >
          {isMobile ? (
            <>
              <Image
                src={mobileImg === 'before' ? item.beforeImage : item.afterImage}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover object-[center_30%]"
                priority
              />
              <span className="absolute top-3 right-3 bg-black/60 text-white text-[10px] px-3 py-1 rounded-full border border-white/20">
                {mobileImg === 'before' ? 'قبل از درمان' : 'بعد از درمان'}
              </span>

              {/* ARROWS (500px to 810px) */}
              {showArrows && (
                <>
                  <button
                    type="button"
                    onClick={() => setMobileImg('after')}
                    aria-label="بعد از درمان"
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-black/50 hover:bg-clinic-coffee-dark text-white backdrop-blur-sm border border-white/20 flex items-center justify-center active:scale-90 hover:scale-105 transition-all duration-200"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>

                  <button
                    type="button"
                    onClick={() => setMobileImg('before')}
                    aria-label="قبل از درمان"
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-black/50 hover:bg-clinic-coffee-dark text-white backdrop-blur-sm border border-white/20 flex items-center justify-center active:scale-90 hover:scale-105 transition-all duration-200"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </>
              )}

              {/* DOTS */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {['before', 'after'].map((type) => (
                  <button
                    key={type}
                    onClick={() => setMobileImg(type)}
                    className={`h-2 rounded-full transition-all ${mobileImg === type ? 'w-6 bg-white' : 'w-2 bg-white/40'}`}
                  />
                ))}
              </div>
            </>
          ) : (
            <>
              <Image src={item.beforeImage} alt="قبل" fill sizes="(max-width: 768px) 100vw, 768px" className="object-cover object-[center_30%]" priority />
              <div className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${sliderPos}%` }}>
                <div className="relative h-full" style={{ width: containerRef.current?.offsetWidth || '100%' }}>
                  <Image src={item.afterImage} alt="بعد" fill sizes="(max-width: 768px) 100vw, 768px" className="object-cover object-[center_30%]" priority />
                </div>
              </div>

              <span className={`absolute top-3 right-3 bg-black/60 text-white text-xs px-3 py-1 rounded-full border border-white/20 transition-opacity ${sliderPos < 90 ? 'opacity-100' : 'opacity-0'}`}>
                قبل از درمان
              </span>
              <span className={`absolute top-3 left-3 bg-clinic-coffee-dark/80 text-clinic-cream-light text-xs px-3 py-1 rounded-full border border-clinic-border/30 transition-opacity ${sliderPos > 10 ? 'opacity-100' : 'opacity-0'}`}>
                بعد از درمان
              </span>

              {/* HANDLE */}
              <div
                onMouseDown={(e) => { setIsDragging(true); handleMove(e.clientX) }}
                className="absolute inset-y-0 z-30 w-7 -translate-x-1/2 cursor-ew-resize group"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-1 bg-white shadow-lg" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white text-clinic-coffee-dark shadow-md flex items-center justify-center text-xs font-bold border border-clinic-border opacity-80 group-hover:opacity-100 transition-opacity">
                  ↔
                </div>
              </div>
            </>
          )}
        </div>

        {/* DETAILS */}
        <div className="p-4 sm:p-5 text-center min-[460px]:text-right shrink-0">
          <h4 className="text-[10px] sm:text-xs font-semibold text-clinic-coffee-medium uppercase">جزئیات درمان</h4>
          <p className="text-xs sm:text-sm text-clinic-coffee-light mt-1 font-light leading-relaxed">{item.description}</p>
        </div>
      </div>
    </div>
  )
}