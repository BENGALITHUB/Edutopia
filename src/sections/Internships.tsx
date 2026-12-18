import { ArrowUpRight, Briefcase } from 'lucide-react'
import { Reveal, SplitHeading } from '../components/motion-ui'
import { onAnchorClick } from '../lib/scroll'

/**
 * Internships — placeholder section under the Opportunities group.
 * Live openings & eligibility criteria land in a later pass.
 */
export function Internships() {
  return (
    <section id="internships" aria-labelledby="internships-title" className="relative bg-ivory py-12 sm:py-16 lg:py-20">
      <div className="wrap">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <p className="eyebrow">Opportunities</p>
            </Reveal>
            <SplitHeading
              id="internships-title"
              parts={['Internships that turn', ['skills into experience.', 'emerald']]}
              className="mt-5 text-[clamp(2.1rem,5vw,3.8rem)] font-bold text-charcoal"
            />
            <Reveal delay={0.12}>
              <p className="mt-5 text-[1.05rem] leading-relaxed text-slate">
                Eligible learners move from training into a structured internship pathway for real workplace exposure.
                Terms, eligibility and duration are shared before enrollment. The current openings board is coming soon.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <a
                href="#contact"
                onClick={(e) => onAnchorClick(e, 'contact')}
                className="btn btn-emerald mt-7 font-semibold"
              >
                Ask about internships
                <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </Reveal>
          </div>
          <Reveal delay={0.16}>
            <span
              aria-hidden="true"
              className="flex h-24 w-24 items-center justify-center rounded-[28px] bg-emerald text-white shadow-[var(--shadow-card)]"
            >
              <Briefcase size={38} />
            </span>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
