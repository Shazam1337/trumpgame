'use client'

import { useWallet } from '@solana/wallet-adapter-react'
import { texts } from '@/constants/texts'
import EmailForm from './EmailForm'
import { motion } from 'framer-motion'

export default function Hero() {
  const { publicKey } = useWallet()

  // Generate fixed positions for gold dots to avoid re-rendering issues
  const goldDots = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    size: 3 + Math.random() * 4,
    delay: Math.random() * 3,
    duration: 2 + Math.random() * 3,
  }))

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 md:pt-28 overflow-hidden" style={{ zIndex: 1 }}>
      {/* Animated Background - Dark gradient with purple/blue */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-950 via-blue-950 to-purple-950">
        {/* Additional depth layers */}
        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/30 via-transparent to-purple-900/30"></div>
      </div>

      {/* Floating Gold Coins - Many small golden dots */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {goldDots.map((dot) => (
          <motion.div
            key={dot.id}
            className="absolute bg-yellow-400 rounded-full"
            style={{
              left: `${dot.left}%`,
              top: `${dot.top}%`,
              width: `${dot.size}px`,
              height: `${dot.size}px`,
              boxShadow: '0 0 6px rgba(251, 191, 36, 0.6)',
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.4, 0.8, 0.4],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: dot.duration,
              repeat: Infinity,
              delay: dot.delay,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text and Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8 relative z-30"
          >
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold drop-shadow-lg">
                <span className="text-yellow-400">Join the Trump</span>
                <br />
                <span className="text-yellow-400">Billionaires</span>
                <br />
                <span className="text-white">Game Waitlist</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-200 leading-relaxed drop-shadow-md">
                {texts.en.hero.subtitle}
              </p>
              <p className="text-sm text-gray-400 italic">
                {texts.en.hero.russianNote}
              </p>
            </div>

            <EmailForm walletAddress={publicKey?.toString()} />

            <p className="text-sm text-gray-400">
              {texts.en.hero.noSpam}
            </p>
          </motion.div>

          {/* Right Column - Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative z-30 flex justify-center lg:justify-end"
          >
            <div className="relative w-64 h-[500px] lg:w-80 lg:h-[600px]">
              {/* Phone Frame */}
              <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 rounded-[3rem] p-2 shadow-2xl">
                <div className="w-full h-full bg-black rounded-[2.5rem] overflow-hidden relative">
                  {/* Phone Screen Content - Using the reference image */}
                  <img 
                    src="/app-reference.jpg" 
                    alt="Trump Billionaires Game" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Glow Effect */}
              <div className="absolute inset-0 bg-purple-500/20 blur-3xl rounded-full -z-10 animate-pulse"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

