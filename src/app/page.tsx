import { CaseDesk } from '@/components/CaseDesk'
import { EXAMPLE_CASES } from '@/lib/cases'

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:py-12">
      <header className="mb-8 max-w-2xl">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Reactie-assistent</h1>
        <p className="mt-3 text-ink-soft">
          Een debiteur reageert op een betaalherinnering. AI leest de reactie, zet de volgende stap klaar en schrijft
          een concept-antwoord.
        </p>
      </header>
      <CaseDesk cases={EXAMPLE_CASES} />
      <footer className="mt-12 text-sm text-ink-soft">Gemaakt met Next.js, de OpenAI API en Vercel.</footer>
    </main>
  )
}
