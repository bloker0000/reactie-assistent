'use client'

import { useState } from 'react'
import type { CollectionCase } from '@/lib/cases'
import { CaseDetail } from './CaseDetail'
import { CaseList } from './CaseList'

type CaseDeskProps = {
  // never empty, the json is parsed with nonempty()
  cases: CollectionCase[]
}

export function CaseDesk({ cases }: CaseDeskProps) {
  const [firstCase] = cases
  const [selectedId, setSelectedId] = useState(firstCase.id)
  const selectedCase = cases.find((collectionCase) => collectionCase.id === selectedId) ?? firstCase
  return (
    // minmax(0, 1fr) keeps the swipe row on a phone from stretching the page sideways
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[19rem_minmax(0,1fr)] lg:items-start">
      <CaseList cases={cases} selectedId={selectedCase.id} onSelect={setSelectedId} />
      {/* keyed per case, so an edited message or an old analysis never shows up on the next case */}
      <CaseDetail key={selectedCase.id} collectionCase={selectedCase} />
    </div>
  )
}
