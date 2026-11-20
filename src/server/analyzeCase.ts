import 'server-only'
import type { AnalyzeResult } from '@/lib/analysis'
import type { CollectionCase } from '@/lib/cases'
import { addDaysToDay, todayInNetherlands } from '@/lib/dates'
import { buildPaymentPlan } from '@/lib/paymentPlan'
import { COLLECTION_POLICY } from '@/lib/policy'
import { redactMessage } from '@/lib/redact'
import type { ModelAnalysis } from '@/lib/schemas'
import { readModelName, requestAnalysis } from './openai'
import { buildModelInput } from './prompt'
import { fillReply } from './reply'
import { findSavedAnalysis } from './savedAnalyses'

export async function analyzeCase(collectionCase: CollectionCase, message: string): Promise<AnalyzeResult> {
  const today = todayInNetherlands()
  const redacted = redactMessage(message, collectionCase.debtorName)
  const modelInput = buildModelInput({ collectionCase, redactedMessage: redacted.text, today })
  const { analysis, source } = await readAnalysis(collectionCase, message, modelInput)
  const paymentPlan = planFromAnalysis(analysis, collectionCase, today)
  return {
    source,
    model: readModelName(),
    modelInput,
    redactions: redacted.redactions,
    analysis,
    paymentPlan,
    reply: fillReply(analysis.reply, { collectionCase, paymentPlan, redactions: redacted.redactions }),
  }
}

async function readAnalysis(collectionCase: CollectionCase, message: string, modelInput: string) {
  try {
    return { analysis: await requestAnalysis(modelInput), source: 'live' as const }
  } catch (error) {
    // a dead key or empty credits should not break the demo for the untouched examples
    const savedAnalysis = findSavedAnalysis(collectionCase, message)
    if (!savedAnalysis) throw error
    console.warn('live analysis failed, using the saved one', error)
    return { analysis: savedAnalysis, source: 'saved' as const }
  }
}

function planFromAnalysis(analysis: ModelAnalysis, collectionCase: CollectionCase, today: string) {
  if (analysis.category !== 'payment_plan' || analysis.requestedTerms === null) return null
  return buildPaymentPlan({
    amountCents: collectionCase.amountCents,
    requestedTerms: analysis.requestedTerms,
    firstDueDate: addDaysToDay(today, COLLECTION_POLICY.firstTermAfterDays),
  })
}
