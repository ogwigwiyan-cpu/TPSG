import Link from 'next/link'
import { PreviewNotice, SiteFooter, SiteHeader } from '@/components/public-site'

type PillarCard = {
  title: string
  description: string
}

type PillarStep = {
  title: string
  description: string
}

type PillarPageProps = {
  number: string
  title: string
  summary: string
  purpose: string
  capabilities: PillarCard[]
  journey: PillarStep[]
  guardrail: string
}

export function PillarPage({
  number,
  title,
  summary,
  purpose,
  capabilities,
  journey,
  guardrail,
}: PillarPageProps) {
  return (
    <div className="min-h-screen bg-[#f6f4ed] text-[#1d3026]">
      <SiteHeader />
      <PreviewNotice />
      <main id="main-content" className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
        <Link href="/" className="text-xs font-bold text-[#55735f] hover:text-[#173b2e]">
          ← Back to TPSG
        </Link>

        <section className="mt-7 grid gap-8 rounded-[1.75rem] bg-[#173b2e] p-7 text-[#f6f2e8] sm:p-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#edc779]">Pillar {number}</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-black tracking-[-0.05em] sm:text-5xl">{title}</h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[#d8e2d8] sm:text-lg">{summary}</p>
          </div>
          <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#edc779]">Purpose</p>
            <p className="mt-3 text-sm leading-6 text-[#e7eee5]">{purpose}</p>
          </div>
        </section>

        <section className="mt-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9b7743]">What this pillar makes possible</p>
            <h2 className="mt-3 text-2xl font-black tracking-[-0.035em] text-[#173b2e] sm:text-3xl">A practical route from intention to action</h2>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {capabilities.map((item, index) => (
              <article key={item.title} className="rounded-2xl border border-[#dfe4dc] bg-white p-5 shadow-[0_10px_28px_rgba(30,57,43,0.04)]">
                <p className="text-[11px] font-black tracking-[0.16em] text-[#9b7743]">0{index + 1}</p>
                <h3 className="mt-6 text-lg font-extrabold text-[#244533]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#6a786d]">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-12 rounded-2xl border border-[#dfe4dc] bg-[#eeefe7] p-6 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9b7743]">Illustrative pathway</p>
          <ol className="mt-6 grid gap-4 md:grid-cols-4">
            {journey.map((step, index) => (
              <li key={step.title} className="rounded-xl border border-white/80 bg-white/75 p-4">
                <p className="text-[11px] font-black text-[#77907b]">STEP 0{index + 1}</p>
                <h3 className="mt-3 text-sm font-extrabold text-[#244533]">{step.title}</h3>
                <p className="mt-2 text-xs leading-5 text-[#6a786d]">{step.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-6 rounded-2xl border border-[#e7dbc0] bg-[#f3ecd9] p-5 sm:p-6">
          <h2 className="text-sm font-extrabold text-[#51452e]">Trust boundary</h2>
          <p className="mt-2 max-w-4xl text-sm leading-6 text-[#685a3d]">{guardrail}</p>
        </section>

        <div className="mt-9">
          <Link href="/" className="inline-flex rounded-full bg-[#173b2e] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#245340]">
            Explore the whole TPSG system
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
