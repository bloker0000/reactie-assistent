import type { PaymentPlan } from './paymentPlan'
import type { Redaction } from './redact'
import type { ModelAnalysis } from './schemas'

export const CATEGORIES = [
  'will_pay',
  'already_paid',
  'payment_plan',
  'dispute',
  'financial_trouble',
  'question',
  'other',
] as const

export const PRIORITIES = ['high', 'normal', 'low'] as const

export const MAX_MESSAGE_LENGTH = 2000

export type Category = (typeof CATEGORIES)[number]
export type Priority = (typeof PRIORITIES)[number]

export type AnalyzeResult = {
  source: 'live' | 'saved'
  model: string
  modelInput: string
  redactions: Redaction[]
  analysis: ModelAnalysis
  paymentPlan: PaymentPlan | null
  reply: string
}
