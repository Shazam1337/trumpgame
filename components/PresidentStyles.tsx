'use client'

import { texts } from '@/constants/texts'
import { motion } from 'framer-motion'
import { useState } from 'react'

const presidentStyles = texts.en.presidentStyles.styles

export default function PresidentStyles() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-purple-900/20">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent"
        >
          {texts.en.presidentStyles.title}
        </motion.h2>

        {/* Desktop Grid */}
        <div className="hidden md:grid md:grid-cols-4 gap-6">
          {presidentStyles.map((style, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
              className="relative group cursor-pointer"
            >
              <div className="aspect-square bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-4 border-2 border-transparent group-hover:border-purple-500 transition-all duration-300 shadow-lg group-hover:shadow-purple-500/50 overflow-hidden">
                {/* President Image */}
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-lg relative">
                  <img 
                    src={`/images/${index + 1}.jpg`}
                    alt={style}
                    className="w-full h-full object-cover rounded-lg"
                    onError={(e) => {
                      const target = e.currentTarget;
                      target.style.display = 'none';
                      const fallback = target.nextElementSibling as HTMLElement;
                      if (fallback) fallback.style.display = 'flex';
                    }}
                  />
                  <div className="text-6xl animate-bounce hidden items-center justify-center">👔</div>
                </div>
              </div>
              <p className="mt-4 text-center text-gray-300 font-medium">
                {style}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Mobile Slider */}
        <div className="md:hidden overflow-x-auto pb-4 -mx-4 px-4">
          <div className="flex space-x-4" style={{ width: 'max-content' }}>
            {presidentStyles.map((style, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="flex-shrink-0 w-64"
              >
                <div className="aspect-square bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-4 border-2 border-purple-500/30 shadow-lg overflow-hidden">
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-600/20 to-blue-600/20 rounded-lg relative">
                    <img 
                      src={`/images/${index + 1}.jpg`}
                      alt={style}
                      className="w-full h-full object-cover rounded-lg"
                      onError={(e) => {
                        const target = e.currentTarget;
                        target.style.display = 'none';
                        const fallback = target.nextElementSibling as HTMLElement;
                        if (fallback) fallback.style.display = 'flex';
                      }}
                    />
                    <div className="text-6xl hidden items-center justify-center">👔</div>
                  </div>
                </div>
                <p className="mt-4 text-center text-gray-300 font-medium">
                  {style}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

