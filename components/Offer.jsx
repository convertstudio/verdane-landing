import SectionHeading from '../ui/SectionHeading.jsx'
import Button from '../ui/Button.jsx'
import { offers } from '../data/content.js'

function PlanCard({ plan }) {
  return (
    <div
      className={`relative flex flex-col rounded border p-8 ${
        plan.featured
          ? 'border-pine bg-ivory shadow-card md:-translate-y-2.5'
          : 'border-line bg-ivory'
      }`}
    >
      {plan.badge && (
        <div className="absolute -top-3 left-7 rounded-full bg-brass px-3 py-1 font-mono text-[10px] uppercase tracking-[0.08em] text-pine">
          {plan.badge}
        </div>
      )}

      <h4 className="mb-1.5 text-[19px]">{plan.name}</h4>
      <div className="mb-5 text-[13px] text-ink-soft">{plan.sub}</div>

      <div className="mb-[22px] flex items-baseline gap-2.5">
        <span className="font-display text-[32px] text-pine">{plan.price}</span>
        <span className="text-sm text-ink-soft line-through">{plan.wasPrice}</span>
      </div>

      <ul className="mb-[26px] flex-1">
        {plan.features.map((feature) => (
          <li key={feature} className="flex gap-2 py-1.5 text-[13.5px] text-ink-soft">
            <span className="font-bold text-moss">✓</span>
            {feature}
          </li>
        ))}
      </ul>

      <Button href="#" variant={plan.featured ? 'primary' : 'outline'} className="w-full">
        Add to Cart
      </Button>
    </div>
  )
}

export default function Offer() {
  return (
    <section className="section bg-stone" id="offer">
      <div className="wrap">
        <SectionHeading
          eyebrow={offers.eyebrow}
          heading={offers.heading}
          align="center"
          className="mb-[50px]"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {offers.plans.map((plan) => (
            <PlanCard key={plan.name} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  )
}
