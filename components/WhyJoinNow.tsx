'use client'

import { texts } from '@/constants/texts'
import { motion } from 'framer-motion'

export default function WhyJoinNow() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent"
        >
          {texts.en.whyJoin.title}
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {texts.en.whyJoin.benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-purple-500/20 hover:border-purple-500/50 transition-all duration-300"
            >
              {/* President Head Circle */}
              <div className="flex justify-center mb-4">
                <div className="w-24 h-24 bg-gradient-to-br from-purple-600/30 to-blue-600/30 rounded-full flex items-center justify-center border-2 border-purple-500/30">
                  <div className="text-5xl">👔</div>
                </div>
              </div>

              <h3 className="text-xl font-semibold text-white mb-2 text-center">
                {benefit.title}
              </h3>
              <p className="text-gray-300 text-center">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

