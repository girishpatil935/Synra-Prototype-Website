import { useEffect, useRef, type RefObject } from 'react'
import gsap from 'gsap'

interface GsapRevealOptions {
  y?: number
  opacity?: number
  duration?: number
  delay?: number
  stagger?: number
  ease?: string
}

/**
 * Custom React Hook for GSAP entry reveals powered by IntersectionObserver
 */
export function useGsapReveal<T extends HTMLElement = HTMLDivElement>(
  options: GsapRevealOptions = {}
): RefObject<T | null> {
  const elementRef = useRef<T | null>(null)

  const {
    y = 35,
    opacity = 0,
    duration = 0.9,
    delay = 0,
    stagger = 0.12,
    ease = 'power3.out',
  } = options

  useEffect(() => {
    const el = elementRef.current
    if (!el) return

    // Bail out if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    const children = el.children.length > 0 ? Array.from(el.children) : [el]

    // Set initial hidden state
    gsap.set(children, { y, opacity })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.to(children, {
              y: 0,
              opacity: 1,
              duration,
              delay,
              stagger,
              ease,
            })
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    )

    observer.observe(el)

    return () => {
      observer.disconnect()
    }
  }, [y, opacity, duration, delay, stagger, ease])

  return elementRef
}
