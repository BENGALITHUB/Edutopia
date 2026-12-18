import logoImg from '../assets/edutopia-logo.png'

interface LogoProps {
  light?: boolean
  size?: 'sm' | 'md' | 'lg'
  variant?: 'horizontal' | 'mark' | 'full'
  className?: string
}

/**
 * Edutopia Kolkata Logo — elongated horizontal lockup:
 * cropped cap+E emblem + themed gradient wordmark + gold-accented tagline.
 * The source PNG has a transparent background, so it merges onto any page colour.
 */
export function Logo({ size = 'md', variant = 'horizontal', className = '' }: LogoProps) {
  const isLarge = size === 'lg'
  const isSmall = size === 'sm'

  // Full stacked artwork (rarely used)
  if (variant === 'full') {
    return (
      <span className={`inline-flex select-none items-center ${className}`}>
        <img
          src={logoImg}
          alt="Edutopia Kolkata"
          className={`${isLarge ? 'h-20 sm:h-24' : isSmall ? 'h-12' : 'h-14 sm:h-16'} w-auto object-contain`}
        />
      </span>
    )
  }

  const emblem = (
    <span
      className={`relative inline-block shrink-0 overflow-hidden ${
        isLarge ? 'h-16 w-16 sm:h-20 sm:w-20' : isSmall ? 'h-10 w-10' : 'h-12 w-12 sm:h-14 sm:w-14'
      }`}
      aria-hidden="true"
    >
      {/* Scale from the top to reveal only the cap / E / book emblem, cropping the baked wordmark below. */}
      <img
        src={logoImg}
        alt=""
        className="h-full w-full origin-top scale-[1.62] object-cover object-top"
      />
    </span>
  )

  if (variant === 'mark') {
    return <span className={`inline-flex select-none ${className}`}>{emblem}</span>
  }

  // horizontal lockup (default): emblem graphic + gradient wordmark + gold-accented tagline
  return (
    <span className={`group inline-flex select-none items-center ${isLarge ? 'gap-3' : 'gap-2 sm:gap-2.5'} ${className}`}>
      <span className="transition-transform duration-300 group-hover:scale-105">{emblem}</span>
      <span className="flex flex-col leading-none">
        <span
          className={`text-gradient font-display font-extrabold tracking-tight ${
            isLarge ? 'text-[2.1rem] sm:text-[2.6rem]' : isSmall ? 'text-[1.4rem]' : 'text-[1.75rem] sm:text-[2rem]'
          }`}
        >
          Edutopia
        </span>
        <span
          className={`mt-1 flex items-center gap-2 font-display font-bold uppercase tracking-[0.12em] ${
            isLarge ? 'text-[0.72rem]' : 'text-[0.58rem] sm:text-[0.64rem]'
          } text-slate`}
        >
          <span className="h-[2px] w-5 rounded-full bg-gradient-to-r from-tangerine to-lime-bright" />
          Upskill · Empower · Stay Relevant
        </span>
      </span>
    </span>
  )
}
