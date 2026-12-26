'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function ImageWithSkeleton({
  className = '',
  containerClassName = '',
  skeletonClassName = '',
  onLoad,
  ...props
}) {
  const [loaded, setLoaded] = useState(Boolean(props.priority))

  if (props.priority) {
    return (
      <div className={`relative w-full h-full ${containerClassName}`}>
        <Image {...props} onLoad={onLoad} className={className} />
      </div>
    )
  }

  return (
    <div className={`relative w-full h-full ${containerClassName}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 clinic-skeleton ${skeletonClassName}`}
        />
      )}
      <Image
        {...props}
        onLoad={(e) => {
          setLoaded(true)
          if (onLoad) onLoad(e)
        }}
        className={`${className} transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  )
}
