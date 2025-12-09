'use client'

import { useState } from 'react'
import { texts, config } from '@/constants/texts'
import { CheckCircleIcon, ExclamationCircleIcon } from '@heroicons/react/24/outline'

interface EmailFormProps {
  walletAddress?: string
}

export default function EmailForm({ walletAddress }: EmailFormProps) {
  const [email, setEmail] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(email)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateEmail(email)) {
      setErrorMessage(texts.en.form.emailInvalid)
      setStatus('error')
      return
    }

    if (!agreed) {
      return
    }

    setStatus('loading')
    setErrorMessage('')

    try {
      const response = await fetch(config.apiEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          walletAddress: walletAddress || null,
        }),
      })

      if (response.ok) {
        setStatus('success')
        setEmail('')
        setAgreed(false)
      } else {
        setStatus('error')
        setErrorMessage(texts.en.form.error)
      }
    } catch (error) {
      setStatus('error')
      setErrorMessage(texts.en.form.error)
    }
  }

  const isDisabled = !agreed || status === 'loading' || status === 'success'

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <input
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            setStatus('idle')
            setErrorMessage('')
          }}
          placeholder={texts.en.hero.emailPlaceholder}
          disabled={status === 'success'}
          className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-gray-400 disabled:opacity-50"
          required
        />
        {errorMessage && status === 'error' && (
          <div className="flex items-center space-x-2 text-red-400 text-sm">
            <ExclamationCircleIcon className="w-4 h-4" />
            <span>{errorMessage}</span>
          </div>
        )}
      </div>

      <div className="flex items-start space-x-2">
        <input
          type="checkbox"
          id="privacy"
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          disabled={status === 'success'}
          className="mt-1 w-4 h-4 text-purple-600 bg-gray-800 border-gray-700 rounded focus:ring-purple-500 focus:ring-2"
        />
        <label htmlFor="privacy" className="text-sm text-gray-300">
          I agree to the{' '}
          <a
            href="/privacy-policy"
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-400 hover:text-purple-300 underline"
          >
            Privacy Policy
          </a>
        </label>
      </div>

      <button
        type="submit"
        disabled={isDisabled}
        className={`w-full py-3 px-6 rounded-lg font-semibold text-lg transition-all ${
          isDisabled
            ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
            : 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-lg shadow-purple-500/50 hover:shadow-xl hover:shadow-purple-500/50 transform hover:scale-105'
        }`}
      >
        {status === 'loading' ? (
          <span className="flex items-center justify-center">
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Submitting...
          </span>
        ) : status === 'success' ? (
          <span className="flex items-center justify-center">
            <CheckCircleIcon className="w-5 h-5 mr-2" />
            {texts.en.form.success}
          </span>
        ) : (
          texts.en.hero.joinButton
        )}
      </button>
    </form>
  )
}

