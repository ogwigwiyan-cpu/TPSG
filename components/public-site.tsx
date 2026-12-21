import Link from 'next/link'

const navigation = [
  { href: '/agenda', label: 'Citizen Agenda' },
  { href: '/power', label: 'Citizen Power' },
  { href: '/oversight', label: 'Citizen Oversight' },
]

export function SiteHeader() {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only z-50 rounded-md bg-white px-4 py-2 text-sm font-semibold text-[#173b2e] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <header className="border-b border-[#dfe4dc] bg-[#f8f7f1]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 gap-y-3 px-5 py-4 sm:px-8">
          <Link href="/" aria-label="TPSG home" className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#173b2e] text-sm font-black text-[#f0c97f]">
              T
            </span>
            <span>
              <span className="block text-sm font-black tracking-[0.16em] text-[#173b2e]">TPSG</span>
              <span className="block text-[10px] tracking-[0.08em] text-[#708075]">THE PEOPLE SHALL GOVERN</span>
            </span>
          </Link>
          <nav aria-label="Primary navigation" className="ml-auto flex flex-wrap items-center gap-x-5 gap-y-2">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} className="text-xs font-semibold text-[#52665a] transition hover:text-[#173b2e] sm:text-sm">
                {item.label}
              </Link>
            ))}
            <Link
              href="/auth"
              className="rounded-full border border-[#b8c7b9] px-4 py-2 text-xs font-bold text-[#315844] transition hover:border-[#315844] hover:bg-white sm:text-sm"
            >
              Pilot access
            </Link>
          </nav>
        </div>
      </header>
    </>
  )
}

export function PreviewNotice() {
  return (
    <div className="border-b border-[#e7dbc0] bg-[#f3ecd9]">
      <p className="mx-auto max-w-7xl px-5 py-2.5 text-xs leading-5 text-[#685a3d] sm:px-8">
        <strong className="font-bold">Public preview.</strong> Sample pathways only. TPSG is not collecting submissions or verifying live reports here.
      </p>
    </div>
  )
}

export function SiteFooter() {
  return (
    <footer className="border-t border-[#dfe4dc] bg-[#f8f7f1]">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-7 text-xs text-[#758177] sm:px-8 md:flex-row md:items-center md:justify-between">
        <p className="max-w-xl leading-5">
          TPSG helps people organise civic participation and follow public commitments. It does not exercise powers held by public institutions.
        </p>
        <div className="flex flex-wrap gap-x-5 gap-y-2 font-semibold">
          <Link href="/agenda" className="hover:text-[#173b2e]">Agenda</Link>
          <Link href="/power" className="hover:text-[#173b2e]">Power</Link>
          <Link href="/oversight" className="hover:text-[#173b2e]">Oversight</Link>
          <Link href="/auth" className="hover:text-[#173b2e]">Pilot access</Link>
        </div>
      </div>
    </footer>
  )
}
