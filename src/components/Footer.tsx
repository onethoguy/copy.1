'use client'

import React from 'react'
import Link from 'next/link'

const Footer = () => {
  return (
    <footer className="py-20 px-6 bg-white border-t border-black/5">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="md:col-span-2">
            <Link href="/" className="text-3xl font-black tracking-tighter mb-6 block">
              WARP
            </Link>
            <p className="text-gray-500 max-w-sm text-lg font-medium leading-relaxed">
              We are a creative agency dedicated to building digital experiences that matter.
            </p>
          </div>
          <div>
            <h5 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-6">Navigation</h5>
            <div className="flex flex-col space-y-4 font-bold uppercase tracking-widest text-sm">
              <Link href="#work" className="hover:text-gray-500 transition-colors">Work</Link>
              <Link href="#services" className="hover:text-gray-500 transition-colors">Services</Link>
              <Link href="#about" className="hover:text-gray-500 transition-colors">About</Link>
              <Link href="#contact" className="hover:text-gray-500 transition-colors">Contact</Link>
            </div>
          </div>
          <div>
            <h5 className="text-xs font-black uppercase tracking-widest text-gray-400 mb-6">Social</h5>
            <div className="flex flex-col space-y-4 font-bold uppercase tracking-widest text-sm">
              <a href="#" className="hover:text-gray-500 transition-colors">Instagram</a>
              <a href="#" className="hover:text-gray-500 transition-colors">Twitter</a>
              <a href="#" className="hover:text-gray-500 transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-gray-500 transition-colors">Dribbble</a>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-black/5 pt-10 text-xs font-bold uppercase tracking-widest text-gray-400">
          <p>© 2024 WARP Agency. All rights reserved.</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-black transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
