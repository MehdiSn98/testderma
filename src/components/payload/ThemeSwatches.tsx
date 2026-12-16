'use client'

import React, { useEffect, useState } from 'react'

const THEMES = [
  {
    id: 'cream-coffee',
    label: 'کرم و قهوه‌ای',
    primary: '#3b271a',
    secondary: '#e7d7be',
  },
  {
    id: 'pearl-navy',
    label: 'آبی و صدفی',
    primary: '#071936',
    secondary: '#dbe6f5',
  },
  {
    id: 'emerald-mint',
    label: 'سبز تیره و نعنایی',
    primary: '#0a3828',
    secondary: '#c8e5d6',
  },
  {
    id: 'blush-rose',
    label: 'صورتی تیره و رز',
    primary: '#561131',
    secondary: '#f5cde0',
  },
] as const

function applyBodyTheme(themeId: string) {
  document.body.dataset.clinicTheme = themeId
  try {
    localStorage.setItem('clinic-admin-theme', themeId)
  } catch {
    // ignore storage errors
  }
}

export default function ThemeSwatches() {
  const [activeTheme, setActiveTheme] = useState<string>('cream-coffee')
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    try {
      const cached = localStorage.getItem('clinic-admin-theme')
      if (cached) {
        setActiveTheme(cached)
        document.body.dataset.clinicTheme = cached
      }
    } catch {
      // ignore
    }

    fetch('/api/globals/site-settings', { credentials: 'include' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.theme) {
          setActiveTheme(data.theme)
          applyBodyTheme(data.theme)
        }
      })
      .catch(() => {})
  }, [])

  const handleSelect = async (themeId: string) => {
    if (themeId === activeTheme || saving) return

    const prev = activeTheme
    setActiveTheme(themeId)
    applyBodyTheme(themeId)
    setSaving(true)

    try {
      const res = await fetch('/api/globals/site-settings', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ theme: themeId }),
      })

      if (!res.ok) {
        throw new Error('Failed to save theme')
      }
    } catch {
      setActiveTheme(prev)
      applyBodyTheme(prev)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="clinic-theme-picker" dir="rtl">
      <div className="clinic-theme-picker__header">
        <span>تم سایت و پنل</span>
        {saving && <span className="clinic-theme-picker__status">در حال ذخیره...</span>}
      </div>

      <div className="clinic-theme-picker__circles" role="radiogroup" aria-label="انتخاب تم رنگی">
        {THEMES.map((item) => {
          const isActive = activeTheme === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelect(item.id)}
              title={item.label}
              aria-label={item.label}
              aria-checked={isActive}
              role="radio"
              className={`clinic-theme-circle ${isActive ? 'is-active' : ''}`}
              style={{
                background: `linear-gradient(135deg, ${item.secondary} 0%, ${item.secondary} 48%, ${item.primary} 52%, ${item.primary} 100%)`,
              }}
            />
          )
        })}
      </div>
    </div>
  )
}
