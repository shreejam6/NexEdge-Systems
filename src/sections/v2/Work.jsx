import { useCallback, useState } from 'react'
import { ArrowUpRight, Play, ShieldCheck } from 'lucide-react'
import Modal from '../../components/ui/Modal'
import VideoPlayer from '../../components/ui/VideoPlayer'
import Reveal from '../../components/ui/Reveal'
import AnchorLink from '../../components/AnchorLink'
import { Eyebrow, Hl, PillButton, SpinBadge, Title } from '../../components/v2/Kit'
import { getDashboard, getProject, projectTypes, walkthroughs } from '../../data/projects'

/** A case-study screen; opens its demo video. */
function ProjectTile({ project, onOpen, className = '', tall = false }) {
  if (!project) return null
  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      aria-haspopup="dialog"
      className={`group relative isolate flex flex-col justify-end overflow-hidden rounded-3xl border border-white/10 bg-night p-6 text-left ${tall ? 'min-h-[420px]' : 'min-h-[260px]'} ${className}`}
    >
      <img src={project.video.poster} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
      <span className="absolute inset-0 -z-10 bg-gradient-to-t from-night from-30% via-night/80 via-55% to-night/5" aria-hidden="true" />
      <span className="absolute top-5 right-5 flex h-12 w-12 items-center justify-center rounded-full bg-mint text-ink transition-transform duration-300 group-hover:scale-110" aria-hidden="true">
        <Play className="ml-0.5 h-5 w-5" fill="currentColor" />
      </span>
      <span className="flex flex-wrap gap-2">
        <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur">{project.industry}</span>
        <span className="rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur">{project.category}</span>
      </span>
      <span className={`mt-3 block font-display font-bold text-white ${tall ? 'text-2xl sm:text-[1.7rem]' : 'text-xl'}`}>{project.title}</span>
      <span className="mt-2 block text-[14px] leading-relaxed text-white/80">{project.summary}</span>
    </button>
  )
}

/** Process automation problems we have solved, as a bento grid of demo videos. */
export default function Work() {
  const [open, setOpen] = useState(null)
  const close = useCallback(() => setOpen(null), [])
  const fleet = getDashboard('fleet-overview')

  return (
    <section id="portfolio" className="relative py-16 sm:py-20 lg:py-28">
      <div className="container-x">
        <Reveal className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Eyebrow>Our Work</Eyebrow>
            <Title>Problems we have <Hl>solved in plants</Hl></Title>
            <p className="mt-5 text-[1.05rem] leading-relaxed text-slate-300">
              Process automation and predictive problems we have solved for industrial clients. Each video walks through the solution with sample data.
            </p>
          </div>
          <PillButton to="/#contact" variant="outline">Discuss Your Plant</PillButton>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <Reveal><ProjectTile project={getProject('soot-blower-effectiveness')} onOpen={setOpen} className="h-full" /></Reveal>
          <Reveal delay={0.08} className="lg:row-span-2"><ProjectTile project={getProject('anode-density-prediction')} onOpen={setOpen} tall className="h-full" /></Reveal>
          <Reveal delay={0.16}><ProjectTile project={getProject('turbine-efficiency-predictive-maintenance')} onOpen={setOpen} className="h-full" /></Reveal>

          <Reveal className="flex flex-col justify-between rounded-3xl bg-gradient-to-br from-aqua to-mint p-7 text-ink">
            <ShieldCheck className="h-10 w-10" strokeWidth={1.75} aria-hidden="true" />
            <div className="mt-8">
              <p className="font-display text-2xl font-extrabold">Your data stays yours.</p>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/80">
                Client names are withheld, and every video and demo on this site uses sample data. Real plant data never leaves our clients&apos; systems.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.16}><ProjectTile project={getProject('id-fan-breakdown-prediction')} onOpen={setOpen} className="h-full" /></Reveal>

          <Reveal className="md:col-span-2">
            <AnchorLink to="/#dashboards" className="group relative isolate flex h-full min-h-[260px] flex-col justify-end overflow-hidden rounded-3xl border border-white/10 bg-night p-6">
              <img src={fleet.poster} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              <span className="absolute inset-0 -z-10 bg-gradient-to-t from-night from-25% via-night/75 via-55% to-night/10" aria-hidden="true" />
              <span className="absolute top-5 right-5 flex h-12 w-12 items-center justify-center rounded-full bg-mint text-ink transition-transform duration-300 group-hover:rotate-45" aria-hidden="true">
                <ArrowUpRight className="h-5 w-5" />
              </span>
              <span className="w-fit rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur">Interactive demos</span>
              <span className="mt-3 block font-display text-xl font-bold text-white">Explore the dashboards we build</span>
              <span className="mt-2 block text-[14px] leading-relaxed text-white/80">Fleet, plant, unit, boiler, mill, air preheater and cooling tower screens, with sample data.</span>
            </AnchorLink>
          </Reveal>
          <Reveal delay={0.08} className="flex flex-col items-center justify-center gap-5 rounded-3xl border border-dashed border-white/20 p-7 text-center">
            <SpinBadge to="/#contact" text="YOUR PLANT NEXT" repeat={2} size={120} tone="mint" label="Discuss your plant" />
            <p className="font-display text-lg font-bold text-white">Have a problem like these?</p>
          </Reveal>
        </div>

        <Reveal className="mt-16 max-w-2xl sm:mt-20">
          <p className="eyebrow text-sky">Dashboard walkthroughs</p>
          <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">Watch our dashboards in action</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
            Screen recordings of dashboards we built for clients, running on sample data with client names removed, and of our shop floor automation concept demo.
          </p>
        </Reveal>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {walkthroughs.map((w, i) => (
            <Reveal key={w.slug} delay={(i % 2) * 0.08}>
              <ProjectTile project={w} onOpen={setOpen} className="h-full" />
            </Reveal>
          ))}
        </div>
      </div>

      <Modal open={Boolean(open)} onClose={close} title={open?.title ?? ''} label={open && `${projectTypes[open.type]?.label} · ${open.industry}`} wide>
        {open && (
          <div>
            <VideoPlayer src={open.video.src} webm={open.video.webm} poster={open.video.poster} title={open.title} duration={open.video.duration} className="aspect-video rounded-xl" />
            <p className="mt-3 text-[12px] text-slate-500">
              {open.type === 'concept' ? 'Screen recording of our concept demo, running on sample data.' : open.recording ? 'Screen recording of the dashboard running on sample data. Client name and real values withheld.' : 'Walkthrough recreated with sample data. Client name and real values withheld.'}
              {open.demo && <> <a href={open.demo} target="_blank" rel="noopener" className="font-semibold text-aqua hover:underline">Try the live demo</a></>}
            </p>
            <p className="mt-5 text-[15px] leading-relaxed text-slate-300">{open.overview}</p>
            {open.challenge && <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 p-5">
                <p className="eyebrow text-sky">The problem</p>
                <p className="mt-2 text-[14px] leading-relaxed text-slate-300">{open.challenge}</p>
              </div>
              <div className="rounded-xl border border-white/10 p-5">
                <p className="eyebrow text-leaf">What we built</p>
                <p className="mt-2 text-[14px] leading-relaxed text-slate-300">{open.solution}</p>
              </div>
            </div>}
            {open.technologies?.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2">
                {open.technologies.map((t) => <li key={t} className="rounded-full border border-white/12 px-3 py-1 text-xs text-slate-300">{t}</li>)}
              </ul>
            )}
          </div>
        )}
      </Modal>
    </section>
  )
}
