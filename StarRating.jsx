function Star({ className }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="currentColor" aria-hidden="true">
      <path d="M10 1.5l2.63 5.33 5.87.85-4.25 4.15 1 5.85L10 14.9l-5.25 2.78 1-5.85L1.5 7.68l5.87-.85z" />
    </svg>
  )
}

/**
 * Row of filled star icons, e.g. for a "4.9 out of 5" rating summary.
 * `count` sets how many stars render (defaults to a full 5-star row).
 */
export default function StarRating({ count = 5, className = '' }) {
  return (
    <div className="flex items-center gap-0.5" role="img" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className={className} />
      ))}
    </div>
  )
}
