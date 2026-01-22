'use client'

import { useEffect } from 'react'

export function SuppressWarnings() {
  useEffect(() => {
    const originalError = console.error
    console.error = (...args: unknown[]) => {
      const message = args[0]
      if (typeof message === 'string' && message.includes('Invalid prop `ref` supplied to `React.Fragment`')) {
        return
      }
      originalError.apply(console, args)
    }

    return () => {
      console.error = originalError
    }
  }, [])

  return null
}
