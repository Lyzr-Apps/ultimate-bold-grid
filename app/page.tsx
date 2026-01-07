/**
 * MAIN PAGE - Greeting App
 *
 * FILE STRUCTURE (DO NOT CHANGE):
 * - app/page.tsx       ← YOU ARE HERE - main page
 * - app/layout.tsx     ← root layout (pre-configured)
 * - app/error.tsx      ← error boundary (pre-configured)
 * - app/not-found.tsx  ← 404 page (pre-configured)
 * - app/loading.tsx    ← loading state (pre-configured)
 * - app/api/           ← API routes
 * - src/components/ui/ ← shadcn/ui components
 * - src/lib/utils.ts   ← cn() helper
 *
 * ⚠️ NEVER create src/app/ - files go in app/ directly!
 * ⚠️ NEVER create error.tsx, not-found.tsx - use the ones here!
 * ⚠️ NEVER import from 'next/document' - App Router doesn't use it!
 */

'use client'

import { useState, useRef, useEffect } from 'react'
import { FiSend, FiRotateCcw } from 'react-icons/fi'

interface GreetingResponse {
  result: {
    greeting: string
    name_used: string
  }
  status: string
  metadata: {
    greeting_style: string
  }
}

export default function HomePage() {
  const [name, setName] = useState('')
  const [greeting, setGreeting] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showGreeting, setShowGreeting] = useState(false)
  const [error, setError] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!name.trim()) {
      setError('Please enter your name')
      return
    }

    setError('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/agent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          agent_id: '695e10b2dc97770fcb8504d4',
          name: name.trim(),
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to fetch greeting')
      }

      const data: GreetingResponse = await response.json()

      if (data.status === 'success' && data.result.greeting) {
        setGreeting(data.result.greeting)
        setShowGreeting(true)
      } else {
        throw new Error('Invalid response format')
      }
    } catch (err) {
      setError('Failed to get greeting. Please try again.')
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleAnotherGreeting = () => {
    setShowGreeting(false)
    setGreeting('')
    setName('')
    setError('')
    inputRef.current?.focus()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-rose-50 flex items-center justify-center p-4">
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulse-soft {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.8;
          }
        }

        .animate-fade-in {
          animation: fadeIn 0.6s ease-out;
        }

        .animate-slide-in {
          animation: slideIn 0.4s ease-out;
        }

        .animate-pulse-soft {
          animation: pulse-soft 2s ease-in-out infinite;
        }

        .input-focus:focus {
          outline: none;
          box-shadow: 0 0 0 3px rgba(251, 146, 60, 0.1), 0 0 0 6px rgba(251, 146, 60, 0.05);
        }

        .button-hover:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 24px rgba(251, 146, 60, 0.3);
        }

        .button-active:active {
          transform: translateY(0);
        }
      `}</style>

      <div className="w-full max-w-lg">
        <div className="mb-8 text-center animate-slide-in">
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-red-500 to-rose-500 mb-2">
            Welcome
          </h1>
          <p className="text-gray-600 text-lg">
            Get a personalized greeting just for you
          </p>
        </div>

        {!showGreeting ? (
          <form onSubmit={handleSubmit} className="animate-fade-in">
            <div className="bg-white rounded-2xl shadow-lg p-8 space-y-6 border border-orange-100">
              <div className="space-y-2">
                <label htmlFor="name" className="block text-sm font-semibold text-gray-800">
                  Your Name
                </label>
                <input
                  ref={inputRef}
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value)
                    if (error) setError('')
                  }}
                  placeholder="Enter your name..."
                  className="input-focus w-full px-6 py-3 text-lg bg-gradient-to-br from-orange-50 to-amber-50 border-2 border-orange-200 rounded-xl text-gray-800 placeholder-gray-500 transition-all duration-300 font-medium"
                  disabled={isLoading}
                  autoFocus
                />
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="button-hover button-active w-full bg-gradient-to-r from-orange-400 via-orange-500 to-rose-500 hover:from-orange-500 hover:via-orange-600 hover:to-rose-600 disabled:opacity-70 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 text-lg shadow-md"
              >
                {isLoading ? (
                  <>
                    <span className="animate-pulse-soft">Processing</span>
                    <div className="animate-pulse-soft">
                      <div className="w-5 h-5 border-2 border-white border-t-orange-200 rounded-full animate-spin" />
                    </div>
                  </>
                ) : (
                  <>
                    <FiSend className="w-5 h-5" />
                    Greet Me
                  </>
                )}
              </button>

              <p className="text-center text-gray-500 text-sm">
                Share your name and receive a warm, personalized greeting
              </p>
            </div>
          </form>
        ) : (
          <div className="animate-fade-in">
            <div className="bg-gradient-to-br from-orange-100 via-amber-50 to-rose-100 rounded-2xl shadow-lg p-10 space-y-6 border border-orange-200">
              <div className="space-y-4">
                <p className="text-gray-600 text-sm font-semibold uppercase tracking-wider">
                  Your Greeting
                </p>
                <div className="bg-white rounded-xl p-8 border-2 border-orange-200">
                  <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-600 via-red-500 to-rose-600 leading-relaxed">
                    {greeting}
                  </p>
                </div>
              </div>

              <button
                onClick={handleAnotherGreeting}
                className="button-hover button-active w-full bg-white border-2 border-orange-300 hover:bg-orange-50 text-orange-600 font-bold py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 text-lg"
              >
                <FiRotateCcw className="w-5 h-5" />
                Get Another Greeting
              </button>

              <p className="text-center text-gray-600 text-sm">
                Want another personalized message? Feel free to ask for more!
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
