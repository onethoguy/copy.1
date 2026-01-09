'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const projects = [
  { id: 1, title: 'Abstract Shapes', category: 'Visual Identity', year: '2024' },
  { id: 2, title: 'Minimalist Loft', category: 'Interior Design', year: '2023' },
  { id: 3, title: 'Digital Odyssey', category: 'Web Experience', year: '2024' },
  { id: 4, title: 'Future Sound', category: 'Audio Branding', year: '2024' },
]

const Works = () => {
  return (
    <section id="work" className="py-32 px-6">
      <div className="container mx-auto">
        <div className="flex justify-between items-end mb-16">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter uppercase">Selected Work</h2>
          <p className="max-w-[300px] text-sm font-medium text-gray-500 uppercase tracking-widest leading-relaxed">
            A collection of projects where design meets strategy.
          </p>
        </div>

        <div className="border-t border-black/10">
          {projects.map((project) => (
            <motion.div
              key={project.id}
              whileHover={{ x: 20 }}
              className="group border-b border-black/10 py-10 md:py-16 flex flex-col md:flex-row md:items-center justify-between cursor-pointer transition-colors hover:bg-black/5 px-4"
            >
              <div className="flex items-center space-x-6">
                <span className="text-sm font-bold opacity-30">{project.id.toString().padStart(2, '0')}</span>
                <h3 className="text-3xl md:text-5xl font-bold tracking-tighter uppercase group-hover:italic transition-all">
                  {project.title}
                </h3>
              </div>
              <div className="flex items-center space-x-12 mt-4 md:mt-0">
                <div className="hidden md:block text-right">
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Category</p>
                  <p className="font-medium uppercase">{project.category}</p>
                </div>
                <div className="hidden md:block text-right">
                  <p className="text-xs font-bold uppercase tracking-widest text-gray-400">Year</p>
                  <p className="font-medium">{project.year}</p>
                </div>
                <div className="w-12 h-12 rounded-full border border-black/10 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors">
                  <ArrowUpRight size={20} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Works
