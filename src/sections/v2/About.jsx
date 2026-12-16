import { LinkedInIcon } from '../../components/icons/SocialIcons'
import Reveal from '../../components/ui/Reveal'
import { Stagger, StaggerItem } from '../../components/fx/Motion'
import { Eyebrow, Hl, PillButton, SpinBadge, Title } from '../../components/v2/Kit'
import { site } from '../../data/site'
import Icon from '../../components/icons/Icon'
import { dashboards, projects } from '../../data/projects'
import { services } from '../../data/services'
import { industries } from '../../data/industries'

const initials = (name) => name.split(' ').map((w) => w[0]).slice(0, 2).join('')

/** Facts we can stand behind: every number is counted from the site's own data. */
const facts = [
  { value: String(services.length), label: 'Technology services' },
  { value: String(industries.length), label: 'Industries we build for' },
  { value: String(projects.length), label: 'Case studies' },
  { value: String(dashboards.length), label: 'Demo dashboards to explore' },
]

function FounderCard({ f }) {
  return (
    <div className="flex h-full flex-col items-center rounded-3xl bg-gradient-to-b from-aqua to-mint p-6 text-center text-ink">
      <span className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-white/70 bg-white/40 font-display text-2xl font-bold">
        {f.photo ? <img src={f.photo} alt={f.name} className="h-full w-full object-cover" loading="lazy" /> : initials(f.name)}
      </span>
      <h3 className="mt-5 font-display text-lg font-bold">{f.name}</h3>
      <p className="mt-1 text-sm font-semibold text-ink/70">{f.role}</p>
      <p className="mt-4 flex-1 border-t border-ink/15 pt-4 text-[14px] leading-relaxed text-ink/80">{f.focus}</p>
      {f.linkedin && (
        <a href={f.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${f.name} on LinkedIn`}
          className="mt-5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink text-white transition-transform hover:scale-110">
          <LinkedInIcon className="h-4 w-4" />
        </a>
      )}
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="relative py-16 sm:py-20 lg:py-28">
      <div className="container-x grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        {/* Left: who we work with + the founders */}
        <div>
          <Reveal className="flex items-center gap-4">
            <div className="flex -space-x-3">
              {industries.map((i) => (
                <span key={i.slug} className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-night bg-gradient-to-br from-aqua to-mint text-ink shadow-sm" title={i.title}>
                  <Icon name={i.icon} className="h-5 w-5" />
                </span>
              ))}
            </div>
            <p className="text-sm leading-snug text-slate-300">
              <span className="block font-display text-lg font-bold text-white">Built for industry</span>
              power, metals, process &amp; manufacturing
            </p>
          </Reveal>

          <div className="relative mt-8">
            <Stagger className="grid gap-5 sm:grid-cols-2" stagger={0.12}>
              {site.founders.map((f) => (
                <StaggerItem key={f.name} className="h-full"><FounderCard f={f} /></StaggerItem>
              ))}
            </Stagger>
            <div className="absolute -top-10 -right-4 hidden lg:block">
              <SpinBadge text="MEET THE FOUNDERS" repeat={2} size={104} />
            </div>
          </div>
        </div>

        {/* Right: the story */}
        <Reveal>
          <Eyebrow>About {site.name}</Eyebrow>
          <Title>More than technology.<br />A <Hl>partner in progress.</Hl></Title>
          <p className="mt-6 text-lg leading-relaxed text-white sm:text-xl">
            We don&apos;t just build dashboards. We turn plant data into decisions your operators, engineers and managers can act on, and we stay with you after go-live.
          </p>
          <p className="mt-5 text-[1.05rem] leading-relaxed text-slate-300">{site.description}</p>

          <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="sr-only">{f.label}</dt>
                <dd className="font-display text-3xl font-bold text-white">{f.value}</dd>
                <dd className="mt-1 text-[13px] leading-snug text-slate-400">{f.label}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-wrap gap-4">
            <PillButton to="/#services">Our Services</PillButton>
            <PillButton to="/#contact" variant="outline">Talk to the founders</PillButton>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
