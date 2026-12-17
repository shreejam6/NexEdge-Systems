import { ArrowUpRight } from 'lucide-react'
import Reveal from '../../components/ui/Reveal'
import AnchorLink from '../../components/AnchorLink'
import { Eyebrow, Hl, PillButton, Title } from '../../components/v2/Kit'
import { dashboards } from '../../data/projects'

/** One demo dashboard: its screen, what it shows, and a link that opens the live demo. */
function DashCard({ d, big = false }) {
  return (
    <a href={d.href} target="_blank" rel="noopener" className={`group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-night transition-colors hover:border-aqua/60 ${big ? 'lg:col-span-2' : ''}`}>
      <span className="relative block overflow-hidden border-b border-white/10">
        <img src={d.poster} alt={`${d.title} ${d.concept ? 'concept demo' : 'demo dashboard'}, sample data`} className={`w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03] ${big ? 'aspect-[16/8]' : 'aspect-[16/10]'}`} loading="lazy" />
        <span className="absolute top-3 left-3 rounded-full bg-night/85 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur">{d.service}</span>
        {d.concept && <span className="absolute top-3 right-3 rounded-full bg-mint px-3 py-1 text-[11px] font-bold text-ink">Concept demo · try it</span>}
      </span>
      <span className="flex flex-1 flex-col p-5">
        <span className="flex items-start justify-between gap-3">
          <span className="font-display text-lg font-bold text-white">{d.title}</span>
          <ArrowUpRight className="h-5 w-5 shrink-0 text-slate-400 transition-all duration-300 group-hover:rotate-45 group-hover:text-leaf" aria-hidden="true" />
        </span>
        <span className="mt-2 block text-[14px] leading-relaxed text-slate-400">{d.text}</span>
        <span className="mt-4 text-[13px] font-semibold text-aqua">Open live demo</span>
      </span>
    </a>
  )
}

/** Demo dashboards: interactive copies of client screens, with names removed and every value changed. */
export default function Dashboards() {
  const [first, ...rest] = dashboards
  return (
    <section id="dashboards" className="relative py-16 sm:py-20 lg:py-24">
      <div className="container-x">
        <Reveal className="rounded-[2rem] border-2 border-aqua/50 bg-ink-2 p-6 sm:p-10 lg:p-12">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <Eyebrow>Demo Dashboards</Eyebrow>
              <Title>Dashboards you can <Hl>click through</Hl></Title>
              <p className="mt-5 text-[1.05rem] leading-relaxed text-slate-300">
                Screens from dashboards we have built for power plants, plus a shop floor concept demo you can type into. Client names, logos and real values have been removed: every figure is sample data.
              </p>
            </div>
            <PillButton to="/?service=business-intelligence-dashboards#contact">Request a walkthrough</PillButton>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <DashCard d={first} big />
            {rest.map((d) => <DashCard key={d.slug} d={d} />)}
            <div className="flex flex-col justify-between gap-6 rounded-2xl bg-gradient-to-br from-aqua to-mint p-6 text-ink sm:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:px-8">
              <div className="max-w-2xl">
                <p className="font-display text-xl font-extrabold">Need one for your plant?</p>
                <p className="mt-3 text-[14px] leading-relaxed text-ink/80">We design each dashboard and shop floor app around your equipment, your KPIs and the people who use it, on the data you already record or the sheets you fill in today.</p>
              </div>
              <AnchorLink to="/#contact" className="inline-flex shrink-0 w-fit items-center gap-1.5 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white">
                Let&apos;s talk <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </AnchorLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
