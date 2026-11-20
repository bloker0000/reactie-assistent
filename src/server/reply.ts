import 'server-only'
import type { CollectionCase } from '@/lib/cases'
import { formatEuros } from '@/lib/money'
import type { PaymentPlan } from '@/lib/paymentPlan'
import { PLACEHOLDERS } from '@/lib/placeholders'
import type { Redaction } from '@/lib/redact'

type ReplyParts = {
  collectionCase: CollectionCase
  paymentPlan: PaymentPlan | null
  redactions: Redaction[]
}

// the payment link stays a placeholder, the platform makes that link itself
export function fillReply(reply: string, { collectionCase, paymentPlan, redactions }: ReplyParts) {
  const values: [string, string][] = [
    [PLACEHOLDERS.name, collectionCase.debtorName],
    [PLACEHOLDERS.invoiceNumber, collectionCase.invoiceNumber],
    [PLACEHOLDERS.amount, formatEuros(collectionCase.amountCents)],
    [PLACEHOLDERS.creditor, collectionCase.creditor],
    ...readUniqueRedactions(redactions),
  ]
  if (paymentPlan) {
    const [firstTerm] = paymentPlan.terms
    values.push([PLACEHOLDERS.termCount, String(paymentPlan.terms.length)])
    values.push([PLACEHOLDERS.termAmount, formatEuros(firstTerm.amountCents)])
  }
  return values.reduce((text, [placeholder, value]) => text.replaceAll(placeholder, value), reply)
}

// the debtors own email or iban may go back into a reply to that debtor, but only when it can only mean one value
function readUniqueRedactions(redactions: Redaction[]): [string, string][] {
  const originalsByPlaceholder = Map.groupBy(redactions, (redaction) => redaction.placeholder)
  return [...originalsByPlaceholder]
    .filter(([placeholder, matches]) => placeholder !== PLACEHOLDERS.name && matches.length === 1)
    .map(([placeholder, [onlyMatch]]) => [placeholder, onlyMatch.original])
}
