import SectionHeading from '../ui/SectionHeading.jsx'
import { problem } from '../data/content.js'

export default function Problem() {
  return (
    <section className="section bg-stone">
      <div className="wrap">
        <SectionHeading
          eyebrow={problem.eyebrow}
          heading={problem.heading}
          className="mb-[52px]"
        />

        <div className="grid grid-cols-1 gap-px border border-line bg-line md:grid-cols-3">
          {problem.cards.map((card) => (
            <div key={card.title} className="bg-stone p-8">
              <span className="mb-3.5 block font-display text-[26px] italic text-brass">
                &ldquo;
              </span>
              <h4 className="mb-2.5 text-[17px]">{card.title}</h4>
              <p className="text-sm leading-[1.6] text-ink-soft">{card.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
