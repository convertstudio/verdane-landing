import { utilityBarItems } from '../data/content.js'

export default function UtilityBar() {
  return (
    <div className="bg-pine font-mono text-[11px] tracking-[0.04em] text-stone">
      <div className="wrap flex flex-wrap justify-center gap-6 py-2.5 sm:gap-9">
        {utilityBarItems.map((item) => (
          <span key={item} className="opacity-85">
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
