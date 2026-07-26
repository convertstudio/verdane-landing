import Eyebrow from '../ui/Eyebrow.jsx'
import { guarantee } from '../data/content.js'

export default function Guarantee() {
  return (
    <section className="section">
      <div className="wrap grid grid-cols-1 items-center gap-10 text-center md:grid-cols-[0.4fr_0.6fr] md:gap-[60px] md:text-left">
        <div className="relative mx-auto flex h-[150px] w-[150px] items-center justify-center rounded-full border border-pine">
          <div className="absolute inset-2.5 rounded-full border border-dashed border-brass" />
          <div className="px-[18px] font-display text-sm leading-[1.3] text-pine">
            {guarantee.seal.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </div>
        </div>

        <div>
          <Eyebrow center={false}>{guarantee.eyebrow}</Eyebrow>
          <h2 className="mb-4 text-[clamp(26px,3.2vw,36px)]">{guarantee.heading}</h2>
          {guarantee.paragraphs.map((p) => (
            <p
              key={p}
              className="mx-auto mb-3.5 max-w-[520px] text-[15px] leading-[1.7] text-ink-soft md:mx-0"
            >
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
