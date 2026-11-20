import { findCase } from '@/lib/cases'
import { HTTP_STATUS } from '@/lib/http'
import { analyzeRequestSchema } from '@/lib/schemas'
import { analyzeCase } from '@/server/analyzeCase'
import { isRequestAllowed, readClientId } from '@/server/rateLimit'

export async function POST(request: Request) {
  if (!isRequestAllowed(readClientId(request))) {
    return errorResponse('Even rustig aan, probeer het over een paar minuten opnieuw.', HTTP_STATUS.tooManyRequests)
  }
  const parsed = analyzeRequestSchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) return errorResponse('De reactie is leeg of te lang.', HTTP_STATUS.badRequest)
  const collectionCase = findCase(parsed.data.caseId)
  if (!collectionCase) return errorResponse('Dit dossier bestaat niet.', HTTP_STATUS.notFound)
  try {
    return Response.json(await analyzeCase(collectionCase, parsed.data.message ?? collectionCase.message))
  } catch (error) {
    console.error('analysis failed', error)
    return errorResponse('De analyse lukte nu niet. Probeer het zo nog eens.', HTTP_STATUS.badGateway)
  }
}

function errorResponse(message: string, status: number) {
  return Response.json({ error: message }, { status })
}
