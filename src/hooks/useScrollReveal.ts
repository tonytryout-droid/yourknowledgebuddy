'use client'

import { useRef } from 'react'
import { useInView } from 'framer-motion'

export function useScrollReveal<T extends Element = HTMLDivElement>() {
  const ref = useRef<T>(null)
  const inView = useInView(ref, { once: true, amount: 0.1 })
  return { ref, inView }
}
