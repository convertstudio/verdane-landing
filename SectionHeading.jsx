import Eyebrow from './Eyebrow.jsx'

/**
 * Pairs an eyebrow label with an <h2>. Used at the top of most sections.
 * `align="center"` centers text and caps the width for readability.
 */
export default function SectionHeading({
  eyebrow,
  heading,
  align = 'left',
  onDark = false,
  className = '',
}) {
  const isCenter = align === 'center'

  return (
    <div
      className={`${isCenter ? 'mx-auto max-w-xl text-center' : 'max-w-xl'} ${className}`}
    >
      <Eyebrow center={isCenter} onDark={onDark}>
        {eyebrow}
      </Eyebrow>
      <h2
        className={`text-[clamp(28px,3.4vw,42px)] leading-[1.15] ${
          onDark ? 'text-ivory' : ''
        }`}
      >
        {heading}
      </h2>
    </div>
  )
}
