import 'server-only'
import OpenAI from 'openai'
import { zodTextFormat } from 'openai/helpers/zod'
import { type ModelAnalysis, modelAnalysisSchema } from '@/lib/schemas'
import { SECOND_MS } from '@/lib/time'
import { INSTRUCTIONS } from './prompt'

const DEFAULT_MODEL = 'gpt-5.4-mini'
const REQUEST_TIMEOUT_SECONDS = 30
// room for the reply plus a little reasoning, and a cap so one call can never get expensive
const MAX_OUTPUT_TOKENS = 3000

export function readModelName() {
  return process.env.OPENAI_MODEL || DEFAULT_MODEL
}

export async function requestAnalysis(modelInput: string): Promise<ModelAnalysis> {
  const client = new OpenAI({ timeout: REQUEST_TIMEOUT_SECONDS * SECOND_MS, maxRetries: 1 })
  const response = await client.responses.parse({
    model: readModelName(),
    instructions: INSTRUCTIONS,
    input: modelInput,
    text: { format: zodTextFormat(modelAnalysisSchema, 'reply_analysis') },
    reasoning: { effort: 'low' },
    max_output_tokens: MAX_OUTPUT_TOKENS,
    // the answer is not kept at openai for later retrieval
    store: false,
  })
  if (!response.output_parsed) throw new Error(`model gave no analysis, status ${response.status}`)
  return response.output_parsed
}
