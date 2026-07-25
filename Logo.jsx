import { brand } from '../../data/content.js'

/**
 * The "VERDANE" wordmark with its signature brass-highlighted letter.
 * Reads brand.name from content.js so the name only lives in one place.
 */
export default function Logo({ className = '' }) {
  const name = brand.name.toUpperCase()
  const accentIndex = name.indexOf('A')

  if (accentIndex === -1) {
    return <span className={className}>{name}</span>
  }

  return (
    <span className={className}>
      {name.slice(0, accentIndex)}
      <span className="text-brass">{name[accentIndex]}</span>
      {name.slice(accentIndex + 1)}
    </span>
  )
}
