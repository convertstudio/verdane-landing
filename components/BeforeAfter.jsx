import SectionHeading from '../ui/SectionHeading.jsx'
import { beforeAfter } from '../data/content.js'

function Column({ tag, items, variant }) {
  const isAfter = variant === 'after'

  return (
    <div className={`p-9 sm:p-10 ${isAfter ? 'bg-stone' : 'bg-ivory'}`}>
      <div
        className={`mb-[22px] font-mono text-[11px] uppercase tracking-[0.1em] ${
          isAfter ? 'text-moss' : 'text-[#a35b45]'
        }`}
      >
        {tag}
      </div>
      <ul>
        {items.map((item) => (
          <li
            key={item}
            className="flex gap-3 border-b border-line py-2.5 text-[14.5px] leading-[1.6] text-ink-soft last:border-b-0"
          >
            <span className={`font-bold ${isAfter ? 'text-moss' : 'text-[#a35b45]'}`}>
              {isAfter ? '✓' : '—'}
            </span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function BeforeAfter() {
  return (
    <section className="section">
      <div className="wrap">
        <SectionHeading
          eyebrow={beforeAfter.eyebrow}
          heading={beforeAfter.heading}
          align="center"
          className="mb-[50px]"
        />

        <div className="grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-2">
          <Column tag={beforeAfter.before.tag} items={beforeAfter.before.items} variant="before" />
          <Column tag={beforeAfter.after.tag} items={beforeAfter.after.items} variant="after" />
        </div>
      </div>
    </section>
  )
}
