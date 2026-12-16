'use client'

import ServiceImageGallery from '@/components/services/ServiceImageGallery'
import { useScrollReveal } from '@/hooks/useScrollReveal'

function ServiceCard({ service, index }) {
  const [cardRef, isVisible] = useScrollReveal(0.05)

  return (
    <section
      ref={cardRef}
      id={service.slug}
      className={`scroll-mt-24 bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-clinic-border shadow-clinic-card hover:shadow-clinic-card-hover transition-all duration-1000 ease-out transform ${
        isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-16 pointer-events-none'
      }`}
    >
      <div
        className={`grid grid-cols-1 lg:grid-cols-12 gap-10 items-center ${
          index % 2 === 1 ? 'lg:[&>*:first-child]:order-last' : ''
        }`}
      >
        <ServiceImageGallery
          images={service.images || service.image}
          title={service.title}
          badge={service.badge}
        />

        <div className="lg:col-span-7 space-y-4 text-center lg:text-right">
          <h2 className="text-2xl sm:text-3xl font-bold text-clinic-coffee-dark">
            {service.title}
          </h2>
          <p className="text-clinic-coffee-light text-base leading-relaxed">
            {service.description}
          </p>

          {service.fullDetails && (
            <div className="p-4 sm:p-5 bg-clinic-cream-light/80 rounded-2xl border border-clinic-border/40 text-xs sm:text-sm text-clinic-coffee leading-loose whitespace-pre-line shadow-inner">
              {service.fullDetails}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default function ServicesList({ services }) {
  return (
    <div className="space-y-16">
      {services.map((service, index) => (
        <ServiceCard key={service.id} service={service} index={index} />
      ))}
    </div>
  )
}
