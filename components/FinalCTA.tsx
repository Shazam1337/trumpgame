'use client'

import { useWallet } from '@solana/wallet-adapter-react'
import { texts } from '@/constants/texts'
import EmailForm from './EmailForm'
import { motion } from 'framer-motion'

export default function FinalCTA() {
  const { publicKey } = useWallet()

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-purple-900/30 to-purple-900/30">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-8"
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            {texts.en.finalCTA.title}
          </h2>
          <p className="text-xl text-gray-300">
            {texts.en.finalCTA.subtitle}
          </p>

          <div className="max-w-md mx-auto">
            <EmailForm walletAddress={publicKey?.toString()} />
          </div>
        </motion.div>
      </div>
    </section>
  )
}

