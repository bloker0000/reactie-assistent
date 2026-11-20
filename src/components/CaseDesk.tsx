'use client'

import { Activity, useState } from 'react'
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
  return (
    // minmax(0, 1fr) keeps the swipe row on a phone from stretching the page sideways
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[19rem_minmax(0,1fr)] lg:items-start">
      <CaseList cases={cases} selectedId={selectedId} onSelect={setSelectedId} />
      <div>
        {/* hidden cases stay mounted, so a typed message or an analysis is still there when you come back */}
        {cases.map((collectionCase) => (
          <Activity key={collectionCase.id} mode={collectionCase.id === selectedId ? 'visible' : 'hidden'}>
            <CaseDetail collectionCase={collectionCase} />
          </Activity>
        ))}
      </div>
    </div>
  )
}
