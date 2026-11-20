import 'server-only'
import { z } from 'zod'
import savedData from '@/data/saved-analyses.json'
import type { CollectionCase } from '@/lib/cases'
import { type ModelAnalysis, modelAnalysisSchema } from '@/lib/schemas'

const savedAnalyses = z.record(z.string(), modelAnalysisSchema).parse(savedData)

// only for an untouched example, an edited message needs a fresh analysis
export function findSavedAnalysis(collectionCase: CollectionCase, message: string): ModelAnalysis | null {
  if (message !== collectionCase.message) return null
  return savedAnalyses[collectionCase.id] ?? null
}
