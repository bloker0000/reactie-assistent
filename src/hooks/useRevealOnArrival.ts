import { useEffect, useRef } from 'react'

// on a laptop the result lands below the fold, so without this a click seems to do nothing
export function useRevealOnArrival<Value>(value: Value | null) {
  const elementRef = useRef<HTMLDivElement>(null)
  const revealedValue = useRef<Value | null>(null)

  useEffect(() => {
    const element = elementRef.current
    // the effect also runs when a hidden case shows again, that should not scroll
    if (!value || !element || revealedValue.current === value) return
    revealedValue.current = value
    const isAlreadyInView = element.getBoundingClientRect().top < window.innerHeight / 2
    if (isAlreadyInView) return
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    element.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' })
  }, [value])

  return elementRef
}
