import { Icon } from './icons/Icons.jsx'
import { shipping } from '../data/content.js'

export default function Shipping() {
  return (
    <section className="section-tight">
      <div className="wrap grid grid-cols-2 gap-9 sm:gap-7 md:grid-cols-4">
        {shipping.map((item) => (
          <div key={item.title} className="px-3 text-center">
            <Icon name={item.icon} className="mx-auto mb-4 h-[26px] w-[26px] text-brass" />
            <h4 className="mb-2 text-[15px]">{item.title}</h4>
            <p className="text-[13px] leading-[1.6] text-ink-soft">{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
