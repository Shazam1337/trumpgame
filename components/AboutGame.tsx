'use client'

import { texts } from '@/constants/texts'
import { motion } from 'framer-motion'
import { CheckIcon } from '@heroicons/react/24/solid'

export default function AboutGame() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              {texts.en.about.title}
            </h2>

            {texts.en.about.paragraphs.map((paragraph, index) => (
              <p key={index} className="text-lg text-gray-300 leading-relaxed">
                {paragraph}
              </p>
            ))}

            <p className="text-sm text-gray-400 italic">
              {texts.en.about.russianNote}
            </p>

            <div className="space-y-3 pt-4">
              <h3 className="text-xl font-semibold text-white">What you can do in the game:</h3>
              {texts.en.about.features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <CheckIcon className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-300">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column - Image */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative w-full aspect-square max-w-md mx-auto">
              {/* Phone Mockup with Logo */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-3 shadow-2xl">
                <div className="w-full h-full bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center relative overflow-hidden">
                  <img
                    src="/LOGO.png"
                    alt="Trump Billionaires Game logo"
                    className="w-full h-full max-w-[80%] max-h-[80%] object-contain drop-shadow-xl animate-float"
                  />
                  {/* Glow effect */}
                  <div className="absolute inset-0 bg-purple-500/20 blur-3xl"></div>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-yellow-400/20 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

