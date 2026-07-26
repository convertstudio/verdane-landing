// Small, dependency-free line icons matching the brand's hand-drawn feel.
// All icons accept a `className` for sizing/coloring via Tailwind
// (default stroke color is brass, set with `stroke="currentColor"`).

const base = {
  fill: 'none',
  strokeWidth: 1.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

export function TargetIcon(props) {
  return (
    <svg viewBox="0 0 24 24" className={props.className} stroke="currentColor" {...base}>
      <path d="M12 2v6M12 16v6M4 12h6M14 12h6" />
      <circle cx="12" cy="12" r="4" />
    </svg>
  )
}

export function DropletIcon(props) {
  return (
    <svg viewBox="0 0 24 24" className={props.className} stroke="currentColor" {...base}>
      <path d="M12 3c4 4 6 7 6 10a6 6 0 1 1-12 0c0-3 2-6 6-10z" />
    </svg>
  )
}

export function PhoneIcon(props) {
  return (
    <svg viewBox="0 0 24 24" className={props.className} stroke="currentColor" {...base}>
      <rect x="4" y="7" width="16" height="12" rx="2" />
      <path d="M8 7V5a4 4 0 0 1 8 0v2" />
    </svg>
  )
}

export function ChoreIcon(props) {
  return (
    <svg viewBox="0 0 24 24" className={props.className} stroke="currentColor" {...base}>
      <path d="M12 20V10M8 14l4-4 4 4" />
      <path d="M5 20h14" />
    </svg>
  )
}

export function CheckIcon(props) {
  return (
    <svg viewBox="0 0 24 24" className={props.className} stroke="currentColor" {...base}>
      <path d="M3 12l3-3 4 4 8-8 3 3" />
    </svg>
  )
}

export function SparkleIcon(props) {
  return (
    <svg viewBox="0 0 24 24" className={props.className} stroke="currentColor" {...base}>
      <path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z" />
    </svg>
  )
}

export function TruckIcon(props) {
  return (
    <svg viewBox="0 0 24 24" className={props.className} stroke="currentColor" {...base}>
      <rect x="2" y="7" width="14" height="10" rx="1" />
      <path d="M16 10h4l2 3v4h-6" />
      <circle cx="7" cy="19" r="1.6" />
      <circle cx="18" cy="19" r="1.6" />
    </svg>
  )
}

export function GlobeIcon(props) {
  return (
    <svg viewBox="0 0 24 24" className={props.className} stroke="currentColor" {...base}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z" />
    </svg>
  )
}

export function ShieldIcon(props) {
  return (
    <svg viewBox="0 0 24 24" className={props.className} stroke="currentColor" {...base}>
      <path d="M12 3l8 4v5c0 5-3.5 7.5-8 9-4.5-1.5-8-4-8-9V7z" />
    </svg>
  )
}

export function DeviceIllustration({ className }) {
  return (
    <svg viewBox="0 0 150 170" className={className} xmlns="http://www.w3.org/2000/svg">
      <rect
        x="35"
        y="10"
        width="80"
        height="120"
        rx="14"
        fill="none"
        stroke="#d8b989"
        strokeWidth="1.4"
      />
      <rect
        x="50"
        y="30"
        width="50"
        height="34"
        rx="3"
        fill="none"
        stroke="#f8f5ee"
        strokeWidth="1"
        opacity="0.5"
      />
      <circle cx="75" cy="88" r="16" fill="none" stroke="#5c7a52" strokeWidth="1.4" />
      <circle cx="75" cy="88" r="4" fill="#b9925a" />
      <line x1="75" y1="130" x2="75" y2="150" stroke="#d8b989" strokeWidth="1.4" />
      <path d="M60 150 Q75 165 90 150" fill="none" stroke="#d8b989" strokeWidth="1.4" />
    </svg>
  )
}

const ICONS = {
  target: TargetIcon,
  droplet: DropletIcon,
  phone: PhoneIcon,
  chore: ChoreIcon,
  check: CheckIcon,
  sparkle: SparkleIcon,
  truck: TruckIcon,
  globe: GlobeIcon,
  shield: ShieldIcon,
}

/** Look up an icon component by string key (used when icon name comes from data). */
export function Icon({ name, className }) {
  const Cmp = ICONS[name]
  if (!Cmp) return null
  return <Cmp className={className} />
}
