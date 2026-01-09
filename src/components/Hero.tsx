'use client'

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (!containerRef.current || !titleRef.current) return

    const tl = gsap.timeline()

    tl.fromTo(
      titleRef.current.querySelectorAll('.char'),
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: 'power4.out' }
    )

    gsap.to(titleRef.current, {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
      y: 100,
      scale: 1.1,
      opacity: 0,
    })
  }, [])

  const splitText = (text: string) => {
    return text.split('').map((char, i) => (
      <span key={i} className="char inline-block">
        {char}
      </span>
    ))
  }

  return (
    <section ref={containerRef} className="relative h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
      <div className="container mx-auto px-6 text-center">
        <h1 ref={titleRef} className="text-[15vw] md:text-[20vw] font-black leading-none tracking-tighter uppercase overflow-hidden">
          {splitText('WARP')}
        </h1>
        <p className="mt-8 text-lg md:text-xl max-w-2xl mx-auto font-medium text-gray-600 uppercase tracking-[0.2em] gsap-reveal">
          Creative agency for the digital age. We build brands and experiences.
        </p>
      </div>

      {/* Decorative background elements could go here */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce">
        <span className="text-xs font-bold tracking-widest uppercase mb-2">Scroll</span>
        <div className="w-px h-10 bg-black"></div>
      </div>
    </section>
  )
}

export default Hero
