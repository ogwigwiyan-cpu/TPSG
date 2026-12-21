import Link from 'next/link'
import { AuthForm } from '@/components/auth-form'

export const dynamic = 'force-dynamic'

export default function AuthPage() {
  const canOpenPilot =
    process.env.TPSG_PILOT_AUTH_ENABLED === 'true' &&
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY)

  if (canOpenPilot) {
    return <AuthForm />
  }

  return (
    <main className="min-h-screen bg-[#f6f4ed] px-5 py-16 text-[#1d3026] sm:px-8">
      <section className="mx-auto max-w-2xl rounded-[1.75rem] border border-[#dfe4dc] bg-white p-7 shadow-[0_16px_48px_rgba(30,57,43,0.06)] sm:p-10">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9b7743]">TPSG pilot</p>
        <h1 className="mt-4 text-3xl font-black tracking-[-0.04em] text-[#173b2e]">Access is being prepared.</h1>
        <p className="mt-4 text-sm leading-6 text-[#66756a]">
          TPSG is aligning the application with the active database schema and its access rules. Registration and personal details are not being collected here yet.
        </p>
        <Link href="/" className="mt-7 inline-flex rounded-full bg-[#173b2e] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#245340]">
          Return to the public preview
        </Link>
      </section>
    </main>
  )
}
