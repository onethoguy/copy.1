'use client'

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'

const Marquee = ({ text }: { text: string }) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current || !textRef.current) return

    const w = textRef.current.offsetWidth
    gsap.to(textRef.current, {
      x: -w / 2,
      duration: 20,
      ease: 'none',
      repeat: -1,
    })
  }, [])

  return (
    <div ref={containerRef} className="overflow-hidden whitespace-nowrap bg-black text-white py-4 border-y border-white/10">
      <div ref={textRef} className="inline-block text-4xl md:text-6xl font-black uppercase tracking-tighter">
        {Array.from({ length: 10 }).map((_, i) => (
          <span key={i} className="mx-8">{text}</span>
        ))}
      </div>
    </div>
  )
}

export default Marquee
