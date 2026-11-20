import { addMonthsToDay } from './dates'
import { COLLECTION_POLICY } from './policy'

export type PlanTerm = {
  number: number
  dueDate: string
  amountCents: number
}

export type PaymentPlan = {
  terms: PlanTerm[]
  requestedTerms: number
  isWithinPolicy: boolean
}

type PlanRequest = {
  amountCents: number
  requestedTerms: number
  firstDueDate: string
}

export function buildPaymentPlan({ amountCents, requestedTerms, firstDueDate }: PlanRequest): PaymentPlan {
  const termCount = fitTermsToPolicy(amountCents, requestedTerms)
  const baseCents = Math.floor(amountCents / termCount)
  const leftoverCents = amountCents - baseCents * termCount
  const terms = Array.from({ length: termCount }, (_, index) => ({
    number: index + 1,
    dueDate: addMonthsToDay(firstDueDate, index),
    // the leftover cents go on the first terms, so the terms add up to the exact amount
    amountCents: index < leftoverCents ? baseCents + 1 : baseCents,
  }))
  return { terms, requestedTerms, isWithinPolicy: termCount === requestedTerms }
}

function fitTermsToPolicy(amountCents: number, requestedTerms: number) {
  const mostTermsForAmount = Math.floor(amountCents / COLLECTION_POLICY.minTermCents)
  return Math.max(1, Math.min(requestedTerms, COLLECTION_POLICY.maxTerms, mostTermsForAmount))
}
