import SectionHeading from '../ui/SectionHeading.jsx'
import { howItWorks } from '../data/content.js'

export default function HowItWorks() {
  return (
    <section className="section" id="how">
      <div className="wrap">
        <SectionHeading
          eyebrow={howItWorks.eyebrow}
          heading={howItWorks.heading}
          align="center"
          className="mb-[60px]"
        />

        <div className="relative grid grid-cols-1 gap-9 md:grid-cols-3">
          <div className="pointer-events-none absolute inset-x-[10%] top-[22px] hidden h-px bg-line md:block" />

          {howItWorks.steps.map((step) => (
            <div key={step.index} className="relative z-10 text-center">
              <div className="mx-auto mb-5 flex h-11 w-11 items-center justify-center rounded-full border border-pine bg-ivory font-display text-base text-pine">
                {step.index}
              </div>
              <h4 className="mb-2.5 text-lg">{step.title}</h4>
              <p className="mx-auto max-w-[260px] text-sm leading-[1.65] text-ink-soft">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
