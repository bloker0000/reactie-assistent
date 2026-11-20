import { formatDay } from '@/lib/dates'
import { formatEuros } from '@/lib/money'
import type { PaymentPlan } from '@/lib/paymentPlan'
import { COLLECTION_POLICY } from '@/lib/policy'

export function PaymentPlanTable({ plan }: { plan: PaymentPlan }) {
  const totalCents = plan.terms.reduce((sum, term) => sum + term.amountCents, 0)
  const policy = `maximaal ${COLLECTION_POLICY.maxTerms} termijnen van minimaal ${formatEuros(COLLECTION_POLICY.minTermCents)}`
  return (
    <section>
      <h3 className="font-semibold">Voorstel voor een regeling</h3>
      <p className="mt-1 text-sm text-ink-soft">Uitgerekend door de code, niet door het model. Beleid: {policy}.</p>
      {!plan.isWithinPolicy && (
        <p className="mt-4 rounded-xl bg-attention p-4">
          Gevraagd zijn {plan.requestedTerms} termijnen. Dat past niet in het beleid, dus dit voorstel blijft erbinnen.
        </p>
      )}
      <table className="mt-4 w-full text-left">
        <thead className="text-sm text-ink-soft">
          <tr>
            <th className="px-3 py-2 font-normal">Termijn</th>
            <th className="px-3 py-2 font-normal">Uiterlijk op</th>
            <th className="px-3 py-2 text-right font-normal">Bedrag</th>
          </tr>
        </thead>
        <tbody>
          {plan.terms.map((term) => (
            <tr key={term.number} className="odd:bg-paper">
              <td className="rounded-l-lg px-3 py-2">{term.number}</td>
              <td className="px-3 py-2">{formatDay(term.dueDate)}</td>
              <td className="rounded-r-lg px-3 py-2 text-right tabular-nums">{formatEuros(term.amountCents)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="font-semibold">
            <td className="px-3 py-2" colSpan={2}>
              Totaal
            </td>
            <td className="px-3 py-2 text-right tabular-nums">{formatEuros(totalCents)}</td>
          </tr>
        </tfoot>
      </table>
    </section>
  )
}
