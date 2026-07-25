import Eyebrow from '../ui/Eyebrow.jsx'
import { testimonials } from '../data/content.js'

function ReviewCard({ quote, name, location }) {
  return (
    <div className="flex flex-col gap-3.5 rounded border border-line bg-ivory p-[26px]">
      <div className="text-[13px] text-brass">★★★★★</div>
      <p className="text-[14.5px] leading-[1.65] text-ink">&ldquo;{quote}&rdquo;</p>
      <div className="mt-auto flex items-center justify-between text-xs text-ink-soft">
        <span>
          {name} — {location}
        </span>
        <span className="flex items-center gap-1 font-mono text-[10px] text-moss">
          ✓ Verified
        </span>
      </div>
    </div>
  )
}

export default function Testimonials() {
  return (
    <section className="section" id="reviews">
      <div className="wrap">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
          <div>
            <Eyebrow>{testimonials.eyebrow}</Eyebrow>
            <h2 className="text-[clamp(28px,3.4vw,42px)]">{testimonials.heading}</h2>
          </div>
          <div className="flex items-center gap-3.5">
            <div className="font-display text-[38px] text-pine">
              {testimonials.summary.score}
            </div>
            <div>
              <div className="text-[13px] text-brass">★★★★★</div>
              <div className="text-xs text-ink-soft">{testimonials.summary.count}</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.reviews.map((review) => (
            <ReviewCard key={review.name} {...review} />
          ))}
        </div>
      </div>
    </section>
  )
}
