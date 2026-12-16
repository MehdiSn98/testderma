'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import ClinicLoader from './ClinicLoader'

export default function InitialPreloader({ posterSrc = '/images/logo-closed.webp' }) {
  const [progress, setProgress] = useState(0)
  const [isFading, setIsFading] = useState(false)
  const [isDone, setIsDone] = useState(false)
  const [started, setStarted] = useState(false)
  const videoRef = useRef(null)

  const beginAnimation = useCallback(() => {
    setStarted((prev) => {
      if (prev) return prev
      const video = videoRef.current
      if (video) {
        try {
          video.currentTime = 0
          const playPromise = video.play()
          if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(() => {})
          }
        } catch {
          // Ignore media reset errors
        }
      }
      return true
    })
  }, [])

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.dataset.preloader = 'active'

    // If video already has its first frame decoded, start immediately
    if (videoRef.current && videoRef.current.readyState >= 2) {
      beginAnimation()
    }

    // Safety fallback so slow networks never stall the preloader
    const fallbackTimer = setTimeout(beginAnimation, 2000)

    return () => {
      clearTimeout(fallbackTimer)
      delete document.documentElement.dataset.preloader
      document.body.style.overflow = prevOverflow || ''
    }
  }, [beginAnimation])

  useEffect(() => {
    if (!started) return

    const duration = 5000
    const start = performance.now()
    let rafId = 0
    let fadeTimeout = null
    let doneTimeout = null

    const tick = (now) => {
      const elapsed = now - start
      const t = Math.min(1, elapsed / duration)
      // منحنی نرم و آرام برای حرکت پیوسته نوار پیشرفت تا ۱۰۰٪
      const eased = 1 - Math.pow(1 - t, 1.8)
      setProgress(Math.round(eased * 100))

      if (t < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        fadeTimeout = setTimeout(() => {
          setIsFading(true)
          delete document.documentElement.dataset.preloader
          window.dispatchEvent(new Event('clinic-preloader-done'))
          document.body.style.overflow = ''
          doneTimeout = setTimeout(() => {
            setIsDone(true)
          }, 500)
        }, 250)
      }
    }

    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      if (fadeTimeout) clearTimeout(fadeTimeout)
      if (doneTimeout) clearTimeout(doneTimeout)
    }
  }, [started])

  if (isDone) return null

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-clinic-cream-light flex items-center justify-center transition-opacity duration-500 ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <ClinicLoader
        label="در حال آماده‌سازی..."
        sublabel="طبیعی، محسوس، همچنان خودت!"
        sublabelEn="Natural, Noticeable, Still You!"
        progress={progress}
        posterSrc={posterSrc}
        videoRef={videoRef}
        onVideoReady={beginAnimation}
      />
    </div>
  )
}
