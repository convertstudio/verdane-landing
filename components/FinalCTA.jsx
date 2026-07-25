import Eyebrow from '../ui/Eyebrow.jsx'
import Button from '../ui/Button.jsx'
import { finalCta } from '../data/content.js'

export default function FinalCTA() {
  return (
    <section className="section bg-pine text-center text-ivory">
      <div className="wrap">
        <Eyebrow center onDark>
          <span className="text-ivory/60">{finalCta.eyebrow}</span>
        </Eyebrow>
        <h2 className="mx-auto mb-[18px] max-w-[640px] text-[clamp(30px,4vw,48px)] text-ivory">
          {finalCta.heading}
        </h2>
        <p className="mx-auto mb-[34px] max-w-[480px] text-[15px] text-ivory/65">
          {finalCta.body}
        </p>

        <div className="mx-auto mb-[30px] max-w-[360px]">
          <div className="mb-2.5 h-1 overflow-hidden rounded bg-ivory/15">
            <div
              className="h-full bg-brass"
              style={{ width: `${finalCta.stockPercent}%` }}
            />
          </div>
          <div className="font-mono text-[11px] text-ivory/60">{finalCta.stockLabel}</div>
        </div>

        <Button href={finalCta.cta.href} variant="gold">
          {finalCta.cta.label}
        </Button>
      </div>
    </section>
  )
}
