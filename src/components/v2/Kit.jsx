import { useId } from 'react'
import { ArrowUpRight, Asterisk } from 'lucide-react'
import AnchorLink from '../AnchorLink'
import Reveal from '../ui/Reveal'

/** Small uppercase label with a star mark, shown above every section heading. */
export function Eyebrow({ children, center = false, className = '' }) {
  return (
    <p className={`flex items-center gap-2 font-display text-[12px] font-bold tracking-[0.16em] text-white uppercase sm:text-[13px] ${center ? 'justify-center' : ''} ${className}`}>
      <Asterisk className="h-4 w-4 text-leaf" strokeWidth={3} aria-hidden="true" />
      {children}
    </p>
  )
}

/** The bold, blue-to-green words inside a light heading. */
export function Hl({ children }) {
  return <span className="font-bold text-brand-grad">{children}</span>
}

/** Large light-weight section heading with <Hl> highlights. */
export function Title({ as: Tag = 'h2', center = false, className = '', children }) {
  return (
    <Tag className={`mt-4 font-display text-[2.1rem] leading-[1.12] font-light tracking-tight text-white sm:text-[2.7rem] lg:text-[3.15rem] ${center ? 'text-center' : ''} ${className}`}>
      {children}
    </Tag>
  )
}

/** Eyebrow + heading + optional intro line, revealed on scroll. */
export function SectionIntro({ eyebrow, title, text, center = false, className = '', children }) {
  return (
    <Reveal className={`${center ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      <Eyebrow center={center}>{eyebrow}</Eyebrow>
      <Title center={center}>{title}</Title>
      {text && <p className={`mt-5 text-base leading-relaxed text-slate-300 sm:text-[1.08rem] ${center ? 'mx-auto max-w-2xl' : 'max-w-2xl'}`}>{text}</p>}
      {children}
    </Reveal>
  )
}

/**
 * Rounded pill button with a separate round arrow beside it.
 * `to` is an in-site link (supports "/#section"); `href` is an external link.
 */
export function PillButton({ to, href, children, variant = 'solid', className = '', ...props }) {
  const solid = variant === 'solid'
  const body = (
    <>
      <span className={`inline-flex h-12 items-center rounded-full px-6 font-display text-[15px] font-semibold transition-colors ${solid ? 'bg-brand text-white group-hover:bg-sky' : 'border border-white/25 text-white group-hover:border-white/60'}`}>
        {children}
      </span>
      <span className="-ml-1 inline-flex h-12 w-12 items-center justify-center rounded-full bg-mint text-ink transition-transform duration-300 group-hover:rotate-45" aria-hidden="true">
        <ArrowUpRight className="h-5 w-5" strokeWidth={2.2} />
      </span>
    </>
  )
  const cls = `group inline-flex items-center ${className}`
  if (href) return <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...props}>{body}</a>
  return <AnchorLink to={to} className={cls} {...props}>{body}</AnchorLink>
}

/**
 * Round badge with text running around its edge and slowly turning,
 * with an arrow in the middle. Used as a playful call to action.
 * tone: 'outline' (text only), 'mint' (soft green disc), 'seal' (solid green
 * disc with white text, a white ring and a blue centre, like a stamp).
 */
export function SpinBadge({ text = "LET'S TALK", repeat = 3, sep = '•', to, size = 128, tone = 'outline', className = '', label }) {
  const id = useId().replace(/:/g, '')
  const seal = tone === 'seal'
  const disc = { outline: 'text-white', mint: 'bg-mint text-ink', seal: 'bg-mint text-ink shadow-xl shadow-black/40' }[tone]
  const words = Array(repeat).fill(`${text} ${sep} `).join('')
  const centre = seal ? 0.46 : 0.38
  const inner = (
    <span className={`relative inline-flex items-center justify-center rounded-full ${disc}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 120 120" className="v2-spin absolute inset-0 h-full w-full" aria-hidden="true">
        <defs><path id={`c${id}`} d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" /></defs>
        <text className="font-display" fontSize={seal ? 12.5 : 10.5} fontWeight="800" letterSpacing="1.5" fill="currentColor">
          <textPath href={`#c${id}`} textLength="280" lengthAdjust={seal ? 'spacing' : 'spacingAndGlyphs'}>{words}</textPath>
        </text>
      </svg>
      {seal ? (
        <span className="inline-flex items-center justify-center rounded-full bg-white" style={{ width: size * centre, height: size * centre }}>
          <span className="inline-flex items-center justify-center rounded-full bg-brand text-white transition-transform duration-300 group-hover:rotate-45" style={{ width: size * 0.3, height: size * 0.3 }}>
            <ArrowUpRight className="h-1/2 w-1/2" strokeWidth={2.4} aria-hidden="true" />
          </span>
        </span>
      ) : (
        <span className={`inline-flex items-center justify-center rounded-full transition-transform duration-300 group-hover:rotate-45 ${tone === 'mint' ? 'bg-ink text-mint' : 'bg-brand text-white'}`} style={{ width: size * centre, height: size * centre }}>
          <ArrowUpRight className="h-1/2 w-1/2" strokeWidth={2.2} aria-hidden="true" />
        </span>
      )}
    </span>
  )
  if (!to) return <span className={`group inline-flex ${className}`} aria-hidden="true">{inner}</span>
  return <AnchorLink to={to} aria-label={label ?? text} className={`group inline-flex ${className}`}>{inner}</AnchorLink>
}
