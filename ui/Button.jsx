const VARIANTS = {
  primary:
    'bg-pine text-ivory border border-pine hover:bg-pine-soft hover:-translate-y-px hover:shadow-card',
  outline:
    'bg-transparent text-pine border border-pine hover:bg-pine hover:text-ivory',
  gold: 'bg-brass text-pine border border-brass hover:bg-brass-light hover:border-brass-light',
}

const SIZES = {
  md: 'px-7 py-3.5 text-[13px]',
  sm: 'px-[18px] py-2.5 text-[11px]',
}

/**
 * Shared call-to-action button. Renders as an anchor so it can be used
 * for in-page scroll links (e.g. "#offer") or external URLs alike.
 */
export default function Button({
  href = '#',
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded font-semibold uppercase tracking-[0.03em] transition-all duration-200 ease-out ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...rest}
    >
      {children}
    </a>
  )
}
