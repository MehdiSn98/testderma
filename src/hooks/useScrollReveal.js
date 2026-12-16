'use client'

import { useEffect, useRef, useState } from 'react'

export function useScrollReveal(threshold = 0.05) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // فقط بار اول که دیده شد اجرا بشه
        if (entry.isIntersecting) {
          setIsVisible(true)
          // انیمیشن که اجرا شد، ناظر رو قطع کن تا دیگه جابه‌جایی اسکرول چک نشه!
          if (ref.current) {
            observer.unobserve(ref.current)
          }
        }
      },
      {
        threshold: threshold,
        rootMargin: '0px 0px 40px 0px',
      },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [threshold])

  return [ref, isVisible]
}
