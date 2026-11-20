'use client'

import { useActionState, useId, useState } from 'react'
import { MAX_MESSAGE_LENGTH } from '@/lib/analysis'
import { type AnalysisState, analyzeAction, IDLE_STATE } from '@/lib/analyzeAction'
import type { CollectionCase } from '@/lib/cases'
import { DEBTOR_TYPE_LABELS } from '@/lib/labels'
import { formatEuros } from '@/lib/money'
import { AnalysisView } from './AnalysisView'
import { Fact } from './Fact'

// only for browsers without field-sizing, the others grow the field with its text
const MESSAGE_ROWS = 9

export function CaseDetail({ collectionCase }: { collectionCase: CollectionCase }) {
  const [message, setMessage] = useState(collectionCase.message)
  const [state, formAction, isPending] = useActionState(analyzeAction, IDLE_STATE)
  const messageId = useId()
  const isEdited = message !== collectionCase.message
  return (
    <section aria-label={`Dossier van ${collectionCase.debtorName}`} className="rounded-2xl bg-surface p-5 sm:p-8">
      <CaseHeading collectionCase={collectionCase} />
      <form action={formAction} className="mt-8">
        <input type="hidden" name="caseId" value={collectionCase.id} />
        <label htmlFor={messageId} className="font-semibold">
          Reactie van de debiteur
        </label>
        <p className="mt-1 text-sm text-ink-soft">Pas hem gerust aan, of typ zelf een reactie.</p>
        <textarea
          id={messageId}
          name="message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          maxLength={MAX_MESSAGE_LENGTH}
          rows={MESSAGE_ROWS}
          className="mt-3 field-sizing-content max-h-[30rem] min-h-40 w-full resize-y rounded-xl bg-paper p-4 leading-relaxed"
        />
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
          <button
            type="submit"
            disabled={isPending || message.trim() === ''}
            className="rounded-xl bg-accent px-5 py-3 font-medium text-on-accent transition-colors hover:bg-accent-hover disabled:opacity-60"
          >
            {isPending ? 'Bezig met lezen...' : 'Analyseer reactie'}
          </button>
          {isEdited && (
            <button
              type="button"
              onClick={() => setMessage(collectionCase.message)}
              className="text-sm underline underline-offset-4"
            >
              Terug naar de originele reactie
            </button>
          )}
        </div>
      </form>
      <div aria-live="polite" aria-busy={isPending} className={isPending ? 'mt-10 opacity-50' : 'mt-10'}>
        <AnalysisOutcome state={state} />
      </div>
    </section>
  )
}

function CaseHeading({ collectionCase }: { collectionCase: CollectionCase }) {
  const debtorType = DEBTOR_TYPE_LABELS[collectionCase.debtorType].toLowerCase()
  return (
    <header>
      <h2 className="text-xl font-semibold">{collectionCase.debtorName}</h2>
      <p className="mt-1 text-ink-soft">
        {collectionCase.creditor}, {debtorType}
      </p>
      <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Fact label="Factuur" value={collectionCase.invoiceNumber} />
        <Fact label="Openstaand" value={formatEuros(collectionCase.amountCents)} />
        <Fact label="Te laat" value={`${collectionCase.daysOverdue} dagen`} />
        <Fact label="Herinneringen" value={String(collectionCase.remindersSent)} />
      </dl>
    </header>
  )
}

function AnalysisOutcome({ state }: { state: AnalysisState }) {
  if (state.status === 'idle') return null
  if (state.status === 'failed') {
    return (
      <p role="alert" className="rounded-xl bg-attention p-4">
        {state.message}
      </p>
    )
  }
  return <AnalysisView result={state.result} />
}
