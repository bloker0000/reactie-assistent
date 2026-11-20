import type { AnalyzeResult } from '@/lib/analysis'
import { REDACTION_LABELS } from '@/lib/labels'
import type { Redaction } from '@/lib/redact'
import { PlusIcon } from './icons'

const listFormat = new Intl.ListFormat('nl', { type: 'conjunction' })

export function ModelInputView({ result }: { result: AnalyzeResult }) {
  const hasRedactions = result.redactions.length > 0
  return (
    <details className="group rounded-xl bg-paper">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 [&::-webkit-details-marker]:hidden">
        <span>
          <span className="block font-semibold">Wat het model zag</span>
          <span className="block text-sm text-ink-soft">{describeRedactions(result.redactions)}</span>
        </span>
        <PlusIcon />
      </summary>
      <div className="px-4 pb-4">
        {hasRedactions && <RedactionTable redactions={result.redactions} />}
        <p className="mt-4 text-sm text-ink-soft">Precies dit ging naar {result.model}:</p>
        <pre className="mt-2 overflow-x-auto rounded-lg bg-surface p-4 font-mono text-sm leading-relaxed whitespace-pre-wrap">
          {result.modelInput}
        </pre>
      </div>
    </details>
  )
}

function describeRedactions(redactions: Redaction[]) {
  if (redactions.length === 0) return 'Er stond niets persoonlijks in dat eruit moest'
  const kinds = new Set(redactions.map((redaction) => REDACTION_LABELS[redaction.kind]))
  return `Vervangen: ${listFormat.format(kinds)}`
}

function RedactionTable({ redactions }: { redactions: Redaction[] }) {
  return (
    <table className="w-full text-left text-sm">
      <thead className="text-ink-soft">
        <tr>
          <th className="py-1 pr-3 font-normal">Soort</th>
          <th className="py-1 pr-3 font-normal">In de reactie</th>
          <th className="py-1 font-normal">Naar het model</th>
        </tr>
      </thead>
      <tbody>
        {redactions.map((redaction) => (
          <tr key={`${redaction.kind}:${redaction.original}`}>
            <td className="py-1 pr-3 first-letter:uppercase">{REDACTION_LABELS[redaction.kind]}</td>
            <td className="py-1 pr-3 break-all">{redaction.original}</td>
            <td className="py-1 font-mono">{redaction.placeholder}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
