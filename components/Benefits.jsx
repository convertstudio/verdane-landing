import Eyebrow from '../ui/Eyebrow.jsx'
import { Icon } from './icons/Icons.jsx'
import { benefits } from '../data/content.js'

export default function Benefits() {
  return (
    <section className="section bg-pine text-ivory">
      <div className="wrap">
        <div className="mb-[52px] flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow onDark>{benefits.eyebrow}</Eyebrow>
            <h2 className="max-w-[520px] text-[clamp(28px,3.4vw,42px)] leading-[1.15] text-ivory">
              {benefits.heading}
            </h2>
          </div>
          <p className="max-w-[340px] text-[15px] leading-[1.6] text-ivory/65">
            {benefits.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-px border border-ivory/14 bg-ivory/14 sm:grid-cols-2 md:grid-cols-3">
          {benefits.items.map((item) => (
            <div key={item.title} className="bg-pine p-8">
              <Icon name={item.icon} className="mb-[18px] h-[22px] w-[22px] text-brass-light" />
              <h4 className="mb-2 text-[16.5px] text-ivory">{item.title}</h4>
              <p className="text-[13.5px] leading-[1.6] text-ivory/60">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
