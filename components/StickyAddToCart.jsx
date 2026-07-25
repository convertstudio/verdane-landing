import { useEffect, useState } from 'react'
import Button from '../ui/Button.jsx'
import { stickyAddToCart } from '../data/content.js'

/**
 * Fixed bottom bar that reveals itself once the hero's CTA buttons
 * (id="hero-ctas") scroll out of the viewport, and hides again when
 * they're back in view.
 */
export default function StickyAddToCart() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const target = document.getElementById('hero-ctas')
    if (!target) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0 }
    )
    observer.observe(target)

    return () => observer.disconnect()
  }, [])

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-[80] border-t border-line bg-ivory shadow-[0_-12px_30px_-20px_rgba(22,38,28,0.3)] transition-transform duration-300 ease-out ${
        visible ? 'translate-y-0' : 'translate-y-[120%]'
      }`}
    >
      <div className="wrap flex items-center justify-between gap-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded bg-pine">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#d8b989" strokeWidth="1.4">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v6M12 16v6" />
            </svg>
          </div>
          <div>
            <div className="hidden text-[13px] font-semibold leading-tight text-pine sm:block">
              {stickyAddToCart.name}
            </div>
            <div className="text-xs text-ink-soft">
              {stickyAddToCart.price}{' '}
              <span className="opacity-60 line-through">{stickyAddToCart.wasPrice}</span>
            </div>
          </div>
        </div>
        <Button href={stickyAddToCart.cta.href} size="sm">
          {stickyAddToCart.cta.label}
        </Button>
      </div>
    </div>
  )
}
