/**
 * Small mono-spaced label used above section headings,
 * e.g. "THE PROBLEM", "OUR PROMISE".
 */
export default function Eyebrow({ children, center = false, onDark = false }) {
  const classes = [
    'eyebrow',
    center ? 'eyebrow--center' : '',
    onDark ? 'eyebrow--on-dark' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return <div className={classes}>{children}</div>
}
