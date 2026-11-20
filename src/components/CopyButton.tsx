'use client'

import { useEffect, useRef, useState } from 'react'
import { SECOND_MS } from '@/lib/time'

const COPIED_VISIBLE_MS = 2 * SECOND_MS

export function CopyButton({ text }: { text: string }) {
  const [isCopied, setIsCopied] = useState(false)
  const resetTimer = useRef<number | undefined>(undefined)

  useEffect(() => clearResetTimer, [])

  function clearResetTimer() {
    window.clearTimeout(resetTimer.current)
  }

  async function copyText() {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      // no clipboard access, the text is still there to select by hand
      return
    }
    setIsCopied(true)
    clearResetTimer()
    resetTimer.current = window.setTimeout(() => setIsCopied(false), COPIED_VISIBLE_MS)
  }

  return (
    <button
      type="button"
      onClick={copyText}
      className="rounded-lg px-3 py-1.5 text-sm font-medium transition-colors hover:bg-chosen"
    >
      {isCopied ? 'Gekopieerd' : 'Kopieer'}
    </button>
  )
}
