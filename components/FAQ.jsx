import { useState } from 'react'
import SectionHeading from '../ui/SectionHeading.jsx'
import { faq } from '../data/content.js'

function FaqItem({ item, isOpen, onToggle }) {
  return (
    <div className="border-b border-line">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-5 px-1 py-[22px] text-left font-display text-[17px] text-pine"
      >
        <span>{item.question}</span>
        <span
          className={`font-sans text-xl text-brass transition-transform duration-[250ms] ${
            isOpen ? 'rotate-45' : ''
          }`}
        >
          +
        </span>
      </button>
      <div
        className="overflow-hidden transition-[max-height] duration-300 ease-in-out"
        style={{ maxHeight: isOpen ? '260px' : '0px' }}
      >
        <p className="max-w-[640px] px-1 pb-[22px] text-[14.5px] leading-[1.7] text-ink-soft">
          {item.answer}
        </p>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section className="section bg-stone" id="faq">
      <div className="wrap">
        <SectionHeading
          eyebrow={faq.eyebrow}
          heading={faq.heading}
          align="center"
          className="mb-[46px]"
        />

        <div className="mx-auto max-w-[760px]">
          {faq.items.map((item, index) => (
            <FaqItem
              key={item.question}
              item={item}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
