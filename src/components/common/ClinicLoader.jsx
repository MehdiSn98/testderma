'use client'

import { useState } from 'react'

export default function ClinicLoader({
  label = 'در حال آماده‌سازی...',
  sublabel = 'طبیعی، محسوس، همچنان خودت!',
  sublabelEn = 'Natural, Noticeable, Still You!',
  progress = null,
  posterSrc = '/images/logo-closed.webp',
  videoRef = null,
  onVideoReady = null,
}) {
  const [videoReady, setVideoReady] = useState(false)
  const hasProgress = typeof progress === 'number'
  const clamped = hasProgress ? Math.max(0, Math.min(100, Math.round(progress))) : 0

  const handleReady = () => {
    if (!videoReady) {
      setVideoReady(true)
    }
    onVideoReady?.()
  }

  return (
    <div
      dir="rtl"
      className="relative min-h-[72vh] w-full flex flex-col items-center justify-center px-4 py-12 bg-clinic-cream-light overflow-hidden select-none"
      role="status"
      aria-live="polite"
      aria-label={label}
    >
      {/* هاله بسیار ملایم پشت لوگو */}
      <div
        className="pointer-events-none absolute w-72 h-72 sm:w-88 sm:h-88 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(38, 24, 15, 0.07) 0%, rgba(59, 39, 26, 0.02) 48%, rgba(59, 39, 26, 0) 74%)',
        }}
      />

      {/* انیمیشن اصلی لوگو با کنتراست بالاتر و طلایی-برنزی تیره‌تر */}
      <div className="relative z-10 w-56 h-56 sm:w-64 sm:h-64 mb-5 flex items-center justify-center">
        <div
          className="relative w-full h-full flex items-center justify-center overflow-hidden"
          style={{
            WebkitMaskImage:
              'radial-gradient(circle closest-side, rgba(0,0,0,1) 68%, rgba(0,0,0,0.45) 86%, rgba(0,0,0,0) 100%)',
            maskImage:
              'radial-gradient(circle closest-side, rgba(0,0,0,1) 68%, rgba(0,0,0,0.45) 86%, rgba(0,0,0,0) 100%)',
          }}
        >
          {!videoReady && posterSrc && (
            <img
              src={posterSrc}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover scale-[1.06] pointer-events-none mix-blend-multiply brightness-[1.12] contrast-[1.38] saturate-[0.72]"
            />
          )}
          <video
            ref={videoRef}
            src="/videos/clinic-logo.mp4"
            poster={posterSrc}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            onCanPlay={handleReady}
            onPlaying={handleReady}
            className={`w-full h-full object-cover scale-[1.06] pointer-events-none mix-blend-multiply brightness-[1.12] contrast-[1.38] saturate-[0.72] transition-opacity duration-300 ${
              videoReady ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </div>
      </div>

      {/* عنوان و نوار پیشرفت فارسی */}
      <div className="relative z-10 w-full max-w-xs flex flex-col items-center text-center gap-3">
        <div className="w-full flex items-center justify-between text-xs sm:text-sm font-bold text-clinic-coffee-dark px-1">
          <span>{label}</span>
          {hasProgress && (
            <span className="font-yekan text-sm text-clinic-coffee-medium">
              {clamped.toLocaleString('fa-IR')}٪
            </span>
          )}
        </div>

        {/* نوار پیشرفت راست‌به‌چپ */}
        <div className="w-full h-3 rounded-full bg-clinic-cream-dark/80 border border-clinic-border shadow-inner overflow-hidden p-0.5">
          {hasProgress ? (
            <div
              className="h-full rounded-full bg-gradient-to-l from-clinic-coffee-dark via-clinic-coffee-medium to-clinic-gold transition-[width] duration-100 ease-out"
              style={{ width: `${clamped}%` }}
            />
          ) : (
            <div className="h-full w-full rounded-full bg-gradient-to-l from-clinic-coffee-dark via-clinic-coffee-medium to-clinic-gold animate-clinic-progress" />
          )}
        </div>

        <div className="flex flex-col items-center gap-1 pt-1.5">
          <span className="text-xs sm:text-sm font-semibold animate-tagline-fa">
            {sublabel}
          </span>
          {sublabelEn && (
            <span dir="ltr" className="text-[11px] sm:text-xs tracking-wide font-light animate-tagline-en">
              {sublabelEn}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
