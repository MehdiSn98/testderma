'use client'

import { useState, useRef } from 'react'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { features } from '@/data/features'

export default function FeaturesGrid({ items = features }) {
  const [featuresRef, isVisible] = useScrollReveal(0.05)
  const activeFeatures = items && items.length > 0 ? items : features

  return (
    <section
      ref={featuresRef}
      className="max-w-6xl mx-auto px-4 sm:px-6 mt-16 sm:mt-20 mb-12"
    >
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
        {activeFeatures.map((feature, index) => (
          <TiltCard
            key={feature.id}
            feature={feature}
            index={index}
            isVisible={isVisible}
          />
        ))}
      </div>
    </section>
  )
}

const FEATURE_SVG_ICONS = {
  '✨': (
    <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l1.912 5.813a2 2 0 001.275 1.275L21 12l-5.813 1.912a2 2 0 00-1.275 1.275L12 21l-1.912-5.813a2 2 0 00-1.275-1.275L3 12l5.813-1.912a2 2 0 001.275-1.275L12 3z" />
    </svg>
  ),
  '🔬': (
    <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 18h8" />
      <path d="M3 22h18" />
      <path d="M14 22a7 7 0 100-14h-1" />
      <path d="M9 14h2" />
      <path d="M9 12a2 2 0 01-2-2V6h6v4a2 2 0 01-2 2Z" />
      <path d="M12 6V3a1 1 0 00-1-1H9a1 1 0 00-1 1v3" />
    </svg>
  ),
  '👩‍⚕️': (
    <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M19 8v6" />
      <path d="M16 11h6" />
    </svg>
  ),
  '🛡️': (
    <svg className="w-5 h-5 sm:w-6 sm:h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  ),
}

function FeatureIcon({ icon }) {
  const key = typeof icon === 'string' ? icon.trim() : ''
  if (FEATURE_SVG_ICONS[key]) {
    return FEATURE_SVG_ICONS[key]
  }
  return <span>{icon}</span>
}

function TiltCard({ feature, index, isVisible }) {
  const cardRef = useRef(null)
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)')
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const rotateX = ((y - centerY) / centerY) * -12
    const rotateY = ((x - centerX) / centerX) * 12

    setTransform(`perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.03, 1.03, 1.03)`)
  }

  const handleMouseEnter = () => {
    setIsHovered(true)
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)')
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: transform,
        transitionProperty: 'transform, opacity',
        transitionDuration: isHovered ? '100ms, 500ms' : '500ms, 500ms',
        transitionTimingFunction: 'ease-out, ease-out',
        transitionDelay: isVisible && !isHovered ? `${index * 50}ms` : '0ms',
        willChange: 'transform',
      }}
      className={`bg-clinic-cream-light rounded-2xl p-4 sm:p-6 border border-clinic-border/40 shadow-clinic-card hover:shadow-clinic-card-hover flex flex-col items-center text-center group transform-gpu cursor-pointer select-none ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-12 pointer-events-none'
      }`}
    >
      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-clinic-cream-dark/80 border border-clinic-border text-clinic-coffee-dark group-hover:bg-clinic-coffee-dark group-hover:text-clinic-cream-light group-hover:border-clinic-coffee-dark flex items-center justify-center text-xl sm:text-2xl mb-3 sm:mb-4 transition-colors duration-300 shadow-inner">
        <FeatureIcon icon={feature.icon} />
      </div>

      <h2 className="text-sm sm:text-lg font-bold text-clinic-coffee-dark mb-1.5 sm:mb-2 group-hover:text-clinic-coffee-medium transition-colors">
        {feature.title}
      </h2>

      <p className="text-[11px] sm:text-sm text-clinic-coffee-light leading-relaxed font-light">
        {feature.description}
      </p>
    </div>
  )
}
