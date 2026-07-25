import { CheckIcon } from './icons/Icons.jsx'
import { hero } from '../data/content.js'

/**
 * Small row of trust markers (warranty, returns, weatherproofing) shown
 * beneath the hero's rating line. Reads from hero.trust in content.js.
 */
export default function TrustBadges() {
  return (
    <div className="flex flex-wrap gap-6">
      {hero.trust.map((item) => (
        <div
          key={item}
          className="flex items-center gap-1.5 font-mono text-[10.5px] tracking-[0.04em] text-ink-soft"
        >
          <CheckIcon className="h-3 w-3 text-moss" />
          {item.toUpperCase()}
        </div>
      ))}
    </div>
  )
}
