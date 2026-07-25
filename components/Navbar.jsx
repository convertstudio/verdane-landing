import { useState } from 'react'
import Button from '../ui/Button.jsx'
import Logo from '../ui/Logo.jsx'
import { nav } from '../data/content.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 border-b border-line bg-ivory/92 backdrop-blur-md">
      <div className="wrap flex items-center justify-between py-[18px]">
        <a href="#" className="font-display text-[22px] font-semibold tracking-[0.01em] text-pine">
          <Logo />
        </a>

        <div className="hidden items-center gap-9 text-sm font-medium md:flex">
          {nav.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-ink-soft transition-colors hover:text-pine"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Button href="#offer" size="sm" className="hidden sm:inline-flex">
            Shop Now
          </Button>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center border border-line text-pine md:hidden"
          >
            <span className="sr-only">Menu</span>
            {open ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-ivory md:hidden">
          <div className="wrap flex flex-col gap-1 py-3">
            {nav.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-2.5 text-sm font-medium text-ink-soft transition-colors hover:text-pine"
              >
                {link.label}
              </a>
            ))}
            <Button href="#offer" size="sm" className="mt-2 w-full sm:hidden">
              Shop Now
            </Button>
          </div>
        </div>
      )}
    </nav>
  )
}
