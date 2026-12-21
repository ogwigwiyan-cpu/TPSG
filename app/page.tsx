import Link from 'next/link'
import { PreviewNotice, SiteFooter, SiteHeader } from '@/components/public-site'

const pillars = [
  {
    number: '01',
    name: 'Citizen Agenda',
    href: '/agenda',
    headline: 'Set shared priorities',
    description: 'Surface needs, deliberate with evidence and shape a transparent agenda people can follow.',
    tags: ['Needs and aspirations', 'Consultations', 'Manifesto and constitution'],
  },
  {
    number: '02',
    name: 'Citizen Power',
    href: '/power',
    headline: 'Turn participation into capability',
    description: 'Coordinate skills, resources and economic choices while protecting each person’s agency.',
    tags: ['Collective action', 'NSD skills intelligence', 'ZAR local economy'],
  },
  {
    number: '03',
    name: 'Citizen Oversight',
    href: '/oversight',
    headline: 'Follow commitments through',
    description: 'Connect public promises to budgets, reported progress, institutional responses and evidence.',
    tags: ['Commitments', 'Projects and budgets', 'Evidence and response'],
  },
]

const accountabilitySteps = [
  'Citizen priority',
  'Public commitment',
  'Reported progress',
  'Institutional response',
  'Evidence and verification',
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#f6f4ed] text-[#1d3026]">
      <SiteHeader />
      <PreviewNotice />
      <main id="main-content">
        <section className="mx-auto max-w-7xl px-5 pb-12 pt-8 sm:px-8 sm:pb-16 sm:pt-12">
          <div className="grid gap-8 overflow-hidden rounded-[1.75rem] bg-[#173b2e] p-7 text-[#f6f2e8] sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:p-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#edc779]">A civic operating system for South Africa</p>
              <h1 className="mt-5 max-w-3xl text-4xl font-black leading-[1.05] tracking-[-0.055em] sm:text-5xl lg:text-6xl">
                Keep public priorities visible until there is an answer.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-[#d8e2d8] sm:text-lg">
                TPSG helps people organise shared priorities, take practical action and follow public commitments through to evidence of delivery.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/agenda" className="rounded-full bg-[#edc779] px-5 py-3 text-sm font-extrabold text-[#173b2e] transition hover:bg-[#f5d994]">
                  Explore Citizen Agenda
                </Link>
                <Link href="/oversight" className="rounded-full border border-white/25 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10">
                  See the accountability path
                </Link>
              </div>
            </div>

            <aside aria-label="How accountability connects" className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 sm:p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.17em] text-[#edc779]">One traceable journey</p>
              <ol className="mt-5 space-y-3">
                {accountabilitySteps.map((step, index) => (
                  <li key={step} className="flex items-center gap-3 text-sm font-semibold text-[#f2f3ec]">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/20 text-[10px] font-black text-[#edc779]">
                      0{index + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
              <p className="mt-5 border-t border-white/15 pt-4 text-xs leading-5 text-[#c8d6ca]">
                This is the product model, not a live record. The preview contains no current public reports or institutional responses.
              </p>
            </aside>
          </div>

          <section id="pillars" className="scroll-mt-8 pt-14 sm:pt-16">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9b7743]">Three connected pillars</p>
                <h2 className="mt-3 text-3xl font-black tracking-[-0.045em] text-[#173b2e]">People set the direction. People act. People follow through.</h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-[#6a786d]">
                Each pillar has a clear purpose and its own accountable workflows.
              </p>
            </div>

            <div className="mt-6 grid gap-4 lg:grid-cols-3">
              {pillars.map((pillar) => (
                <article key={pillar.number} className="flex h-full flex-col rounded-2xl border border-[#dfe4dc] bg-white p-5 shadow-[0_10px_28px_rgba(30,57,43,0.04)] sm:p-6">
                  <p className="text-[11px] font-black tracking-[0.16em] text-[#9b7743]">PILLAR {pillar.number}</p>
                  <h3 className="mt-5 text-xl font-black tracking-[-0.035em] text-[#244533]">{pillar.name}</h3>
                  <p className="mt-2 text-sm font-bold text-[#52705a]">{pillar.headline}</p>
                  <p className="mt-3 flex-1 text-sm leading-6 text-[#6a786d]">{pillar.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={pillar.name + ' areas'}>
                    {pillar.tags.map((tag) => (
                      <li key={tag} className="rounded-full bg-[#eff2eb] px-3 py-1.5 text-[11px] font-semibold text-[#58715d]">{tag}</li>
                    ))}
                  </ul>
                  <Link href={pillar.href} className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-[#315844] hover:text-[#173b2e]">
                    Explore pillar <span aria-hidden="true">→</span>
                  </Link>
                </article>
              ))}
            </div>
          </section>

          <section id="journey" className="mt-14 rounded-2xl border border-[#dfe4dc] bg-[#eeefe7] p-6 sm:mt-16 sm:p-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9b7743]">Designed for follow-through</p>
              <h2 className="mt-3 text-2xl font-black tracking-[-0.04em] text-[#173b2e] sm:text-3xl">The public should be able to see what happened next.</h2>
              <p className="mt-3 text-sm leading-6 text-[#6a786d]">
                TPSG links the citizen agenda to practical participation and the public response, while keeping sources and verification status visible.
              </p>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {accountabilitySteps.map((step, index) => (
                <div key={step} className="rounded-xl border border-white bg-white/75 p-4">
                  <p className="text-[11px] font-black text-[#78927c]">0{index + 1}</p>
                  <p className="mt-3 text-sm font-extrabold leading-5 text-[#31513d]">{step}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="systems" className="mt-6 grid gap-4 md:grid-cols-2">
            <article className="rounded-2xl border border-[#dfe4dc] bg-white p-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9b7743]">National Skills Database</p>
              <h2 className="mt-3 text-xl font-black text-[#244533]">Make skills supply visible.</h2>
              <p className="mt-3 text-sm leading-6 text-[#6a786d]">
                NSD is intended to understand the skills and qualifications people actually have, examine claimed shortages and connect people with opportunity.
              </p>
            </article>
            <article className="rounded-2xl border border-[#e7dbc0] bg-[#f3ecd9] p-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9b7743]">ZAR</p>
              <h2 className="mt-3 text-xl font-black text-[#51452e]">Help citizens direct economic choices.</h2>
              <p className="mt-3 text-sm leading-6 text-[#685a3d]">
                ZAR is intended to make local purchasing and collective economic participation more visible as a way to build broad-based prosperity.
              </p>
            </article>
          </section>

          <section className="mt-6 rounded-2xl border border-[#dfe4dc] bg-[#f8f7f1] p-5 sm:p-6">
            <h2 className="text-sm font-extrabold text-[#31513d]">Independent systems, deliberate connections</h2>
            <p className="mt-2 max-w-4xl text-sm leading-6 text-[#6a786d]">
              TPSG, NSD and ZAR keep distinct purposes and records. A shared account must not mean unrestricted data sharing; any link needs a specific purpose and the person’s choice.
            </p>
          </section>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
