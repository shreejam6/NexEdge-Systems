/**
 * NexEdge Systems mark: a white "n" on a blue rounded square, with the green dot.
 * Inline so it stays crisp at any size and can be animated.
 */
export function LogoMark({ className = 'h-8 w-8' }) {
  return (
    <svg viewBox="0 0 512 512" className={className} aria-hidden="true">
      <rect width="512" height="512" rx="185" fill="#3B82F6" />
      <path d="M146.7 181.4V385.3M146.7 277.3a102.8 102.8 0 0 1 205.6 0V385.3" fill="none" stroke="#fff" strokeWidth="67.7" strokeLinecap="round" />
      <circle cx="380.1" cy="130.2" r="50.3" fill="#8CD94A" />
    </svg>
  )
}

/**
 * Full logo: the mark plus the NexEdge Systems name, set in the site's display font
 * (Manrope) so it stays sharp at any size.
 * variant="wordmark" — icon + name, for the navbar.
 * variant="full"     — icon + name + "We Build, What's next", for the footer.
 */
export default function Logo({ variant = 'wordmark', className = '' }) {
  const full = variant === 'full'
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`} role="img" aria-label="NexEdge Systems">
      <LogoMark className={full ? 'h-14 w-14' : 'h-9 w-9 sm:h-10 sm:w-10'} />
      <span className="flex flex-col font-display leading-none" aria-hidden="true">
        <span className={`whitespace-nowrap tracking-tight ${full ? 'text-[1.75rem]' : 'text-[1.35rem] sm:text-[1.55rem]'}`}>
          <span className="font-extrabold text-white">Nex</span>
          <span className="bg-gradient-to-r from-[#6EACE9] to-[#80C685] bg-clip-text font-extrabold text-transparent">E</span>
          <span className="font-extrabold text-white">dge</span>
          <span className="ml-1.5 font-light text-[#7fb0ff]">systems</span>
        </span>
        {full && <span className="mt-1.5 text-sm font-medium tracking-wide text-slate-400">We Build, What's next</span>}
      </span>
    </span>
  )
}
