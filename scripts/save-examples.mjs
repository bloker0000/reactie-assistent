// saves a live analysis of every example, the api falls back to these when openai cant be reached
import { readFile, writeFile } from 'node:fs/promises'

const API_URL = process.env.API_URL ?? 'http://localhost:3000/api/analyze'
const JSON_INDENT = 2
const casesFile = new URL('../src/data/cases.json', import.meta.url)
const savedFile = new URL('../src/data/saved-analyses.json', import.meta.url)

const cases = JSON.parse(await readFile(casesFile, 'utf8'))
const savedAnalyses = {}

for (const collectionCase of cases) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ caseId: collectionCase.id }),
  })
  const result = await response.json()
  if (!response.ok || result.source !== 'live') throw new Error(`no live analysis for ${collectionCase.id}`)
  savedAnalyses[collectionCase.id] = result.analysis
  console.log(`saved ${collectionCase.id}`)
}

await writeFile(savedFile, `${JSON.stringify(savedAnalyses, null, JSON_INDENT)}\n`)
