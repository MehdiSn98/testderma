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
      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-clinic-cream-card group-hover:bg-clinic-coffee-dark text-clinic-coffee-dark group-hover:text-clinic-cream-light flex items-center justify-center text-xl sm:text-2xl mb-3 sm:mb-4 transition-colors duration-300 shadow-inner">
        {feature.icon}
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
