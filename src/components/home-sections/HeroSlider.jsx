'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import ImageWithSkeleton from '@/components/common/ImageWithSkeleton'
import { servicesSlides } from '@/data/services'

export default function HeroSlider({ slides = servicesSlides }) {
  const SLIDE_DURATION = 5000
  const activeSlides = slides && slides.length > 0 ? slides : servicesSlides
  const [currentSlide, setCurrentSlide] = useState(0)
  const [loadedSlides, setLoadedSlides] = useState(() => new Set([0]))
  const [timerKey, setTimerKey] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [waitingPreloader, setWaitingPreloader] = useState(false)
  const touchStartX = useRef(0)
  const touchEndX = useRef(0)
  const timerRef = useRef(null)
  const remainingRef = useRef(SLIDE_DURATION)
  const startedAtRef = useRef(Date.now())

  useEffect(() => {
    if (document.documentElement.dataset.preloader === 'active') {
      setWaitingPreloader(true)
      clearSlideTimer()
      remainingRef.current = SLIDE_DURATION
      setCurrentSlide(0)
    }

    const onPreloaderDone = () => {
      remainingRef.current = SLIDE_DURATION
      setCurrentSlide(0)
      setTimerKey((prev) => prev + 1)
      setWaitingPreloader(false)
    }

    window.addEventListener('clinic-preloader-done', onPreloaderDone)
    return () => window.removeEventListener('clinic-preloader-done', onPreloaderDone)
  }, [])

  useEffect(() => {
    setLoadedSlides((prev) => {
      if (prev.has(currentSlide)) return prev
      const next = new Set(prev)
      next.add(currentSlide)
      return next
    })
  }, [currentSlide])

  const clearSlideTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }

  const scheduleNextSlide = (delay) => {
    clearSlideTimer()
    startedAtRef.current = Date.now()
    timerRef.current = setTimeout(() => {
      remainingRef.current = SLIDE_DURATION
      setCurrentSlide((prev) => (prev === activeSlides.length - 1 ? 0 : prev + 1))
      setTimerKey((prev) => prev + 1)
    }, Math.max(50, delay))
  }

  const resetTimer = () => {
    remainingRef.current = SLIDE_DURATION
    setTimerKey((prev) => prev + 1)
    if (!isPaused) {
      scheduleNextSlide(SLIDE_DURATION)
    }
  }

  useEffect(() => {
    if (isPaused || waitingPreloader) return
    scheduleNextSlide(remainingRef.current)
    return () => clearSlideTimer()
  }, [currentSlide, timerKey, isPaused, waitingPreloader, activeSlides.length])

  const handleMouseEnter = () => {
    clearSlideTimer()
    const elapsed = Date.now() - startedAtRef.current
    remainingRef.current = Math.max(50, remainingRef.current - elapsed)
    setIsPaused(true)
  }

  const handleMouseLeave = () => {
    setIsPaused(false)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) =>
      prev === activeSlides.length - 1 ? 0 : prev + 1
    )
    resetTimer()
  }

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? activeSlides.length - 1 : prev - 1
    )
    resetTimer()
  }

  const handleTouchStart = (e) => {
    touchStartX.current = e.targetTouches[0].clientX
  }

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX
  }

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return

    const distance = touchStartX.current - touchEndX.current

    if (distance < -50) nextSlide()
    else if (distance > 50) prevSlide()

    touchStartX.current = 0
    touchEndX.current = 0
  }

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6">
      <div
        className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] rounded-3xl overflow-hidden isolation-isolate shadow-clinic-hero"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {activeSlides.map((slide, index) => {
          // استخراج هوشمند اولین تصویر، چه به صورت single string باشه چه array (با اسم images یا image)
          const rawImg = slide.images || slide.image
          const bgImage = Array.isArray(rawImg) ? rawImg[0] : rawImg
          const shouldRenderImage = index === 0 || index === currentSlide || loadedSlides.has(index)

          return (
            <div
              key={slide.id}
              className={`absolute inset-0 w-full h-full transition-opacity duration-500 ease-in-out ${
                index === currentSlide
                  ? 'opacity-100 z-10 pointer-events-auto'
                  : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <div className="absolute inset-0">
                {shouldRenderImage && (
                  <ImageWithSkeleton
                    src={bgImage}
                    alt={slide.title}
                    fill
                    priority={index === 0}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    fetchPriority={index === 0 ? 'high' : 'auto'}
                    sizes="(max-width: 640px) 100vw, (max-width: 1200px) 92vw, 1152px"
                    className="object-cover object-center"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-clinic-coffee-darkest/90 via-clinic-coffee-darkest/60 to-clinic-coffee-darkest/25 md:bg-gradient-to-l md:from-clinic-coffee-darkest/25 md:via-clinic-coffee-darkest/70 md:to-clinic-coffee-darkest/90" />
              </div>

              <div className="relative z-20 h-full p-6 pb-12 sm:p-10 sm:pb-16 md:p-12 md:pb-20 pr-8 sm:pr-14 md:pr-20 flex flex-col justify-end md:flex-col md:justify-center text-right">
                <div className="max-w-xl">
                  <span className="inline-block bg-clinic-cream-card/90 text-clinic-coffee-dark text-xs font-semibold px-3.5 py-1 rounded-full border border-clinic-border mb-3 backdrop-blur-md shadow-sm">
                    {slide.badge}
                  </span>

                  {index === 0 ? (
                    <h1 className="text-2xl sm:text-4xl font-bold text-clinic-cream-light leading-tight mb-3 drop-shadow-md">
                      {slide.title}
                    </h1>
                  ) : (
                    <h2 className="text-2xl sm:text-4xl font-bold text-clinic-cream-light leading-tight mb-3 drop-shadow-md">
                      {slide.title}
                    </h2>
                  )}

                  <p className="text-clinic-cream-dark text-xs sm:text-sm md:text-base mb-6 leading-relaxed font-normal line-clamp-2 sm:line-clamp-3 drop-shadow">
                    {slide.description}
                  </p>

                  <Link
                    href={slide.link}
                    className="inline-flex items-center justify-center gap-2 bg-clinic-coffee-dark hover:bg-clinic-coffee-deep text-clinic-cream-light font-medium text-xs sm:text-sm px-5 py-2.5 rounded-xl shadow-lg shadow-clinic-coffee-darkest/50 transition-all duration-200 hover:-translate-y-0.5 active:scale-95 border border-clinic-border/20"
                  >
                    <span>توضیحات بیشتر</span>

                    <svg
                      className="w-4 h-4 rotate-180"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          )
        })}

        {/* دکمه اسلاید قبلی */}
        <button
          onClick={prevSlide}
          aria-label="اسلاید قبلی"
          className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-clinic-coffee-darkest/60 text-clinic-cream-light hover:bg-clinic-coffee-dark backdrop-blur-md border border-clinic-border/30 items-center justify-center transition-all hover:scale-105 active:scale-95"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* دکمه اسلاید بعدی */}
        <button
          onClick={nextSlide}
          aria-label="اسلاید بعدی"
          className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-30 w-10 h-10 rounded-full bg-clinic-coffee-darkest/60 text-clinic-cream-light hover:bg-clinic-coffee-dark backdrop-blur-md border border-clinic-border/30 items-center justify-center transition-all hover:scale-105 active:scale-95"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* نقاط راهنما (Dots) */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-0.5">
          {activeSlides.map((_, index) => {
            const isActive = index === currentSlide
            return (
              <button
                key={index}
                onClick={() => {
                  setCurrentSlide(index)
                  resetTimer()
                }}
                aria-label={`برو به اسلاید ${index + 1}`}
                className="min-w-[28px] min-h-[28px] flex items-center justify-center rounded-full focus:outline-none"
              >
                <span
                  className={`relative block h-2.5 rounded-full overflow-hidden transition-all duration-300 ${
                    isActive
                      ? 'w-9 sm:w-11 bg-clinic-coffee-darkest/55 border border-clinic-cream-card/80 backdrop-blur-sm shadow-sm'
                      : 'w-2.5 bg-white/40 border border-white/30 hover:bg-white/70'
                  }`}
                >
                  {isActive && (
                    <span
                      key={`${currentSlide}-${timerKey}`}
                      style={{ animationPlayState: isPaused || waitingPreloader ? 'paused' : 'running' }}
                      className="absolute inset-0 rounded-full bg-clinic-cream-card animate-hero-dot-progress"
                    />
                  )}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
