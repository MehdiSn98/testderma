'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

export default function ScrollHandler() {
  const pathname = usePathname()

  useEffect(() => {
    if (!window.__tabId) {
      window.__tabId = Math.random().toString(36).substring(2)

      const storedTabId = sessionStorage.getItem('current_tab_id')

      if (!storedTabId) {
        sessionStorage.setItem('current_tab_id', window.__tabId)
      }
    }

    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }

    const scrollKey = `scroll_${pathname}`
    const savedScroll = sessionStorage.getItem(scrollKey)

    if (savedScroll !== null) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          window.scrollTo(0, Number(savedScroll))
        })
      })
    }

    const handleScroll = () => {
      sessionStorage.setItem(scrollKey, window.scrollY.toString())
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      handleScroll()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [pathname])

  return null
}