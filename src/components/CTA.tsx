'use client'

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const CTA = () => {
  const gridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!gridRef.current) return

    gsap.to(gridRef.current, {
      scrollTrigger: {
        trigger: gridRef.current,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
      y: -50,
    })
  }, [])

  return (
    <section id="contact" className="py-20 px-6">
      <div className="container mx-auto">
        <div className="relative h-[600px] md:h-[800px] rounded-[2rem] overflow-hidden flex flex-col items-center justify-center text-center">
          {/* Background Grid */}
          <div ref={gridRef} className="absolute inset-0 grid grid-cols-3 md:grid-cols-6 gap-2 opacity-50">
            {Array.from({ length: 18 }).map((_, i) => (
              <div key={i} className="relative aspect-square">
                <img
                  src={`https://cdn.prod.website-files.com/68711b2b9332a934a2b42342/687cf${710 + i}5b273fec7fd698b5_1753015140492.webp`}
                  alt=""
                  className="w-full h-full object-cover grayscale"
                  onError={(e) => {
                    // Fallback image if the URL doesn't exist
                    (e.target as HTMLImageElement).src = 'https://picsum.photos/400/400?random=' + i
                  }}
                />
              </div>
            ))}
          </div>
          
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80"></div>

          {/* Content */}
          <div className="relative z-10 px-6">
            <h2 className="text-6xl md:text-9xl font-black text-white uppercase tracking-tighter mb-8">
              Say Hello!
            </h2>
            <p className="text-white/70 text-lg md:text-xl max-w-xl mx-auto mb-10 uppercase tracking-widest font-medium">
              Ready to start your next project with us?
            </p>
            <a
              href="mailto:hello@warp.com"
              className="inline-flex items-center space-x-4 bg-white text-black px-10 py-5 rounded-full text-lg font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors"
            >
              <span>Get in touch</span>
              <div className="w-8 h-8 bg-black/10 rounded-full flex items-center justify-center">
                →
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CTA
