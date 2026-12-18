import { ArrowUpRight, Users } from 'lucide-react'
import { Reveal, SplitHeading } from '../components/motion-ui'
import { onAnchorClick } from '../lib/scroll'

/**
 * Mentors — placeholder section under the Courses group.
 * Full mentor profiles & bios land in a later pass.
 */
export function Mentors() {
  return (
    <section id="mentors" aria-labelledby="mentors-title" className="relative bg-white py-12 sm:py-16 lg:py-20">
      <div className="wrap">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <p className="eyebrow">Meet the mentors</p>
            </Reveal>
            <SplitHeading
              id="mentors-title"
              parts={['Learn from people', ['who have done it.', 'emerald']]}
              className="mt-5 text-[clamp(2.1rem,5vw,3.8rem)] font-bold text-charcoal"
            />
            <Reveal delay={0.12}>
              <p className="mt-5 text-[1.05rem] leading-relaxed text-slate">
                Every course is backed by working practitioners who guide you through projects, reviews and career
                direction. Detailed mentor profiles are on their way — tell us your goals and we’ll match you with the
                right guide.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <a
                href="#contact"
                onClick={(e) => onAnchorClick(e, 'contact')}
                className="btn btn-emerald mt-7 font-semibold"
              >
                Talk to a mentor
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </Reveal>
          </div>
          <Reveal delay={0.16}>
            <span
              aria-hidden="true"
              className="flex h-24 w-24 items-center justify-center rounded-[28px] bg-mint text-emerald shadow-[var(--shadow-card)]"
            >
              <Users size={40} />
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
