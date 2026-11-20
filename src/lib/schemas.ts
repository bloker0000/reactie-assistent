import { z } from 'zod'
import { CATEGORIES, MAX_MESSAGE_LENGTH, PRIORITIES } from './analysis'

// the descriptions reach the model as part of the json schema
export const modelAnalysisSchema = z.object({
  category: z.enum(CATEGORIES).describe('What the debtor wants or says.'),
  priority: z.enum(PRIORITIES).describe('high when the team should act today.'),
  priorityReason: z.string().describe('Dutch, one short sentence.'),
  summary: z.string().describe('Dutch, one sentence, no personal data.'),
  nextStep: z.string().describe('Dutch, one sentence: what the team or the system does now.'),
  needsHuman: z.boolean().describe('true when a colleague has to decide before anything is sent.'),
  humanReason: z.string().nullable().describe('Dutch, one short sentence. null when needsHuman is false.'),
  requestedTerms: z.number().int().nullable().describe('Monthly terms for a payment plan, otherwise null.'),
  promisedDate: z.iso.date().nullable().describe('The day the debtor promises to pay, otherwise null.'),
  reply: z.string().describe('Dutch email body to the debtor, with the placeholders.'),
})

export type ModelAnalysis = z.infer<typeof modelAnalysisSchema>

export const analyzeRequestSchema = z.object({
  caseId: z.string(),
  message: z.string().trim().min(1).max(MAX_MESSAGE_LENGTH).optional(),
})
