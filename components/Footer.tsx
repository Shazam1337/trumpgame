'use client'

import { texts } from '@/constants/texts'

export default function Footer() {
  return (
    <footer className="border-t border-purple-500/20 bg-black/50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 items-start">
          {/* Logo and Copyright */}
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-white/5 border border-purple-500/30">
              <img
                src="/LOGO.png"
                alt="Trump Billionaires Game logo"
                className="w-10 h-10 object-contain"
              />
            </div>
            <p className="text-sm text-gray-400">
              {texts.en.footer.copyright}
            </p>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold">Legal</h3>
            <div className="space-y-2">
              <a
                href="/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-gray-400 hover:text-purple-400 transition-colors"
              >
                {texts.en.footer.privacyPolicy}
              </a>
              <a
                href="/terms-of-use"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-gray-400 hover:text-purple-400 transition-colors"
              >
                {texts.en.footer.termsOfUse}
              </a>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold">Disclaimer</h3>
            <p className="text-xs text-gray-400 leading-relaxed">
              {texts.en.footer.disclaimer}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

