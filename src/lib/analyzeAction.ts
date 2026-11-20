import type { AnalyzeResult } from './analysis'

export type AnalysisState =
  { status: 'idle' } | { status: 'done'; result: AnalyzeResult } | { status: 'failed'; message: string }

export const IDLE_STATE: AnalysisState = { status: 'idle' }

const UNKNOWN_FAILURE = 'De analyse lukte niet. Probeer het zo nog eens.'
const NO_CONNECTION = 'Geen verbinding met de server. Probeer het zo nog eens.'

export async function analyzeAction(_previousState: AnalysisState, formData: FormData): Promise<AnalysisState> {
  const response = await fetch('/api/analyze', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ caseId: formData.get('caseId'), message: formData.get('message') }),
  }).catch(() => null)
  if (!response) return { status: 'failed', message: NO_CONNECTION }
  const body = await response.json().catch(() => null)
  if (!response.ok || !body) return { status: 'failed', message: body?.error ?? UNKNOWN_FAILURE }
  return { status: 'done', result: body as AnalyzeResult }
}
