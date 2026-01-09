'use client'

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const metrics = [
  { label: 'Projects Completed', value: 250 },
  { label: 'Satisfied Clients', value: 120 },
  { label: 'Team Members', value: 15 },
  { label: 'Years Experience', value: 8 },
]

const Metrics = () => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const counters = containerRef.current.querySelectorAll('.counter')
    counters.forEach((counter) => {
      const target = parseInt(counter.getAttribute('data-target') || '0')
      gsap.fromTo(counter, 
        { innerText: 0 },
        {
          innerText: target,
          duration: 2,
          snap: { innerText: 1 },
          scrollTrigger: {
            trigger: counter,
            start: 'top 90%',
          }
        }
      )
    })
  }, [])

  return (
    <section className="py-20 bg-white px-6">
      <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {metrics.map((metric, i) => (
          <div key={i} className="text-center md:text-left">
            <h4 className="text-5xl md:text-7xl font-black tracking-tighter mb-2">
              <span className="counter" data-target={metric.value}>0</span>
              <span className="text-blue-600">+</span>
            </h4>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-gray-400">{metric.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Metrics
