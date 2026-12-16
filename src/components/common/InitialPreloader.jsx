'use client'

import { useEffect, useState } from 'react'
import ClinicLoader from './ClinicLoader'

export default function InitialPreloader() {
  const [progress, setProgress] = useState(0)
  const [isFading, setIsFading] = useState(false)
  const [isDone, setIsDone] = useState(false)

  useEffect(() => {
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.dataset.preloader = 'active'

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
          document.body.style.overflow = prevOverflow || ''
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
      delete document.documentElement.dataset.preloader
      document.body.style.overflow = prevOverflow || ''
    }
  }, [])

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
      />
    </div>
  )
}
