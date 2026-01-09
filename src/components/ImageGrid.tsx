'use client'

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const images = [
  'https://cdn.prod.website-files.com/68711b2b9332a934a2b42342/687cf7105b273fec7fd698b5_1753015140492.webp',
  'https://cdn.prod.website-files.com/68711b2b9332a934a2b42342/687cf9d75b273fec7fd71591_1753014843215.webp',
  'https://cdn.prod.website-files.com/68711b2b9332a934a2b42342/687cf987ab424fc85062ac7a_1753014642333.webp',
  'https://cdn.prod.website-files.com/68711b2b9332a934a2b42342/687cf814e6bd886ed221ae90_1753015021490.webp',
]

const ImageGrid = () => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const items = containerRef.current.querySelectorAll('.grid-item')
    items.forEach((item, i) => {
      const speed = (i + 1) * 0.2
      gsap.to(item, {
        scrollTrigger: {
          trigger: item,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
        y: -100 * speed,
      })
    })
  }, [])

  return (
    <section ref={containerRef} className="py-20 px-6">
      <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
        {images.map((src, i) => (
          <div
            key={i}
            className={`grid-item relative aspect-[3/4] overflow-hidden rounded-2xl ${
              i % 2 === 0 ? 'mt-20' : 'mt-0'
            }`}
          >
            <img
              src={src}
              alt={`Warp Image ${i + 1}`}
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
            />
          </div>
        ))}
      </div>
    </section>
  )
}

export default ImageGrid
