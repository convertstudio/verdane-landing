import Button from '../ui/Button.jsx'
import Eyebrow from '../ui/Eyebrow.jsx'
import Reveal from '../ui/Reveal.jsx'
import StarRating from '../ui/StarRating.jsx'
import TrustBadges from './TrustBadges.jsx'
import { DeviceIllustration } from './icons/Icons.jsx'
import { hero } from '../data/content.js'

function ScheduleStrip({ days }) {
  return (
    <div className="flex w-full border-y border-ivory/12">
      {days.map(({ day, active }, i) => (
        <div
          key={i}
          className={`flex-1 border-r border-ivory/12 px-1 py-2.5 text-center font-mono text-[10px] tracking-[0.08em] last:border-r-0 ${
            active ? 'font-semibold text-ivory' : 'text-ivory/55'
          }`}
        >
          {day}
          <span
            className={`mx-auto mt-1.5 block h-[5px] w-[5px] rotate-45 rounded-[50%_50%_50%_0] bg-brass transition-opacity duration-500 ${
              active ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </div>
      ))}
    </div>
  )
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-14 pt-10 sm:pt-16">
      {/* Ambient background glow — pure CSS, no image weight */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{ background: 'radial-gradient(circle, rgba(185,146,90,0.18), transparent 70%)' }}
        aria-hidden="true"
      />

      <div className="wrap relative grid grid-cols-1 items-center gap-11 md:grid-cols-[1.05fr_0.95fr] md:gap-16">
        {/* Copy column */}
        <Reveal effect="up">
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 className="mb-5 text-[clamp(34px,4.6vw,58px)] leading-[1.05]">
            {hero.heading[0]}
            <br />
            <em className="font-medium not-italic italic text-brass">{hero.heading[1]}</em>
          </h1>
          <p className="mb-8 max-w-[460px] text-[17px] leading-[1.65] text-ink-soft">
            {hero.lead}
          </p>

          <div id="hero-ctas" className="mb-7 flex flex-wrap gap-3.5">
            <Button href={hero.primaryCta.href} variant="primary">
              {hero.primaryCta.label}
            </Button>
            <Button href={hero.secondaryCta.href} variant="outline">
              {hero.secondaryCta.label}
            </Button>
          </div>

          <div className="mb-7 flex items-center gap-3 text-[13px] text-ink-soft">
            <StarRating count={5} className="h-4 w-4 text-brass" />
            <span>
              {hero.rating.score} out of 5 — {hero.rating.count}
            </span>
          </div>

          <TrustBadges />
        </Reveal>

        {/* Device visual column */}
        <Reveal effect="scale" delay={120}>
          <div className="relative rounded bg-pine p-9 shadow-card">
            <div className="relative overflow-hidden rounded bg-gradient-to-br from-pine-soft to-pine px-7 pb-7 pt-10">
              <div
                className="pointer-events-none absolute -right-[30%] -top-[40%] h-[280px] w-[280px] animate-floatSlow rounded-full"
                style={{
                  background:
                    'radial-gradient(circle, rgba(185,146,90,0.25), transparent 70%)',
                }}
              />
              <DeviceIllustration className="relative mx-auto mb-7 w-[150px] animate-floatSlow" />
              <div className="mb-1.5 text-center font-mono text-[10px] uppercase tracking-[0.1em] text-brass-light">
                {hero.device.label}
              </div>
              <div className="mb-5 text-center font-display text-[19px] text-ivory">
                {hero.device.title}
              </div>

              <div className="rounded border border-ivory/14 bg-ivory/[0.06] p-[18px]">
                <ScheduleStrip days={hero.device.days} />
                {hero.device.rows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between border-b border-ivory/10 py-3 text-[12px] text-ivory/75 last:border-b-0"
                  >
                    <span>{row.label}</span>
                    {row.pill ? (
                      <span className="relative flex items-center gap-1.5 rounded-full bg-moss/35 px-2.5 py-0.5 font-mono text-[10px] text-[#c9e3bd]">
                        <span className="relative flex h-1.5 w-1.5">
                          <span className="absolute inline-flex h-full w-full animate-ping1 rounded-full bg-[#c9e3bd]" />
                          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#c9e3bd]" />
                        </span>
                        {row.value}
                      </span>
                    ) : (
                      <b className="font-semibold text-ivory">{row.value}</b>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="absolute -bottom-[18px] -left-[18px] flex items-center gap-2.5 rounded border border-line bg-ivory px-[18px] py-3.5 shadow-card animate-fadeUp" style={{ animationDelay: '500ms' }}>
              <div className="font-display text-[22px] text-pine">{hero.floatBadge.number}</div>
              <div className="font-mono text-[10px] leading-tight text-ink-soft">
                {hero.floatBadge.label[0]}
                <br />
                {hero.floatBadge.label[1]}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
