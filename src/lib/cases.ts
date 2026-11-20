import { z } from 'zod'
import caseData from '@/data/cases.json'

const DEBTOR_TYPES = ['consumer', 'business'] as const

const collectionCaseSchema = z.object({
  id: z.string(),
  creditor: z.string(),
  debtorName: z.string(),
  debtorType: z.enum(DEBTOR_TYPES),
  invoiceNumber: z.string(),
  amountCents: z.number().int().positive(),
  daysOverdue: z.number().int().nonnegative(),
  remindersSent: z.number().int().nonnegative(),
  message: z.string(),
})

export type CollectionCase = z.infer<typeof collectionCaseSchema>
export type DebtorType = CollectionCase['debtorType']

// parsed once, so a typo in the json fails loud instead of half rendering
export const EXAMPLE_CASES = z.array(collectionCaseSchema).nonempty().parse(caseData)

export function findCase(caseId: string) {
  return EXAMPLE_CASES.find((collectionCase) => collectionCase.id === caseId)
}
