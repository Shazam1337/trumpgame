'use client'

import { useState } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import { useWalletModal } from '@solana/wallet-adapter-react-ui'
import { config } from '@/constants/texts'
import { Bars3Icon } from '@heroicons/react/24/outline'

export default function Navigation() {
  const { publicKey, disconnect } = useWallet()
  const { setVisible } = useWalletModal()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleConnect = () => {
    setVisible(true)
  }

  const formatAddress = (address: string) => {
    return `${address.slice(0, 4)}...${address.slice(-4)}`
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-purple-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 md:h-24">
          {/* Logo */}
          <div className="flex-shrink-0">
            <div className="w-14 h-14 md:w-16 md:h-16 rounded-lg flex items-center justify-center bg-white/5 border border-purple-500/30">
              <img
                src="/LOGO.png"
                alt="Trump Billionaires Game logo"
                className="w-12 h-12 md:w-14 md:h-14 object-contain"
              />
            </div>
          </div>

          {/* Title - Center */}
          <div className="flex-1 flex justify-center hidden sm:flex">
            <h1 className="text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold">
              <span className="text-yellow-400">Trump</span>{' '}
              <span className="text-white">Billionaires Game</span>
            </h1>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <a
              href={config.twitterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-white transition-colors"
              aria-label="Twitter"
            >
              <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            {publicKey ? (
              <div className="flex items-center space-x-4">
                <span className="text-base text-gray-300 font-mono">
                  {formatAddress(publicKey.toString())}
                </span>
                <button
                  onClick={disconnect}
                  className="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors text-base font-medium"
                >
                  Disconnect
                </button>
              </div>
            ) : (
              <button
                onClick={handleConnect}
                className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 rounded-lg transition-all font-medium text-lg shadow-lg shadow-purple-500/50"
              >
                Connect Wallet
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-300 hover:text-white"
              aria-label="Menu"
            >
              <Bars3Icon className="w-7 h-7" />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-3">
            <a
              href={config.twitterUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
            >
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
              <span className="text-base">Twitter</span>
            </a>
            {publicKey ? (
              <div className="space-y-2">
                <div className="text-base text-gray-300 font-mono">
                  {formatAddress(publicKey.toString())}
                </div>
                <button
                  onClick={disconnect}
                  className="w-full px-5 py-2.5 bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors text-base font-medium"
                >
                  Disconnect
                </button>
              </div>
            ) : (
              <button
                onClick={handleConnect}
                className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 rounded-lg transition-all font-medium text-lg"
              >
                Connect Wallet
              </button>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}

