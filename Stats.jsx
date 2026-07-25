import { stats } from '../data/content.js'

export default function Stats() {
  return (
    <section className="border-y border-line">
      <div className="wrap grid grid-cols-2 gap-y-7 py-11 sm:gap-y-0 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="px-3 text-center">
            <div className="font-display text-[clamp(28px,3vw,40px)] text-pine">
              {stat.value}
            </div>
            <div className="mt-1.5 font-mono text-[10.5px] uppercase tracking-[0.05em] text-ink-soft">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
