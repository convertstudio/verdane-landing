import Logo from '../ui/Logo.jsx'
import { footer } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="bg-pine pb-24 pt-11 text-ivory/55">
      <div className="wrap flex flex-wrap items-center justify-between gap-4">
        <div className="font-display text-[22px] font-semibold text-ivory">
          <Logo />
        </div>
        <div className="flex gap-[26px] text-[13px]">
          {footer.links.map((link) => (
            <a key={link.label} href={link.href} className="transition-colors hover:text-ivory">
              {link.label}
            </a>
          ))}
        </div>
      </div>
      <div className="wrap">
        <div className="mt-[26px] font-mono text-[11px] opacity-50">{footer.copyright}</div>
      </div>
    </footer>
  )
}
