import { useEffect, useRef, useState } from 'react'

const EFFECTS = {
  up: {
    hidden: 'opacity-0 translate-y-4',
    shown: 'opacity-100 translate-y-0',
  },
  scale: {
    hidden: 'opacity-0 scale-[0.97]',
    shown: 'opacity-100 scale-100',
  },
}

/**
 * Fades/slides its children in once they scroll into view.
 * Respects prefers-reduced-motion by rendering fully visible, unanimated.
 */
export default function Reveal({ children, effect = 'up', delay = 0, className = '' }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduceMotion(mq.matches)
  }, [])

  useEffect(() => {
    if (reduceMotion) {
      setVisible(true)
      return undefined
    }

    const node = ref.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(node)

    return () => observer.disconnect()
  }, [reduceMotion])

  const { hidden, shown } = EFFECTS[effect] || EFFECTS.up

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${visible ? shown : hidden} ${className}`}
      style={{ transitionDelay: reduceMotion ? '0ms' : `${delay}ms` }}
    >
      {children}
    </div>
  )
}
