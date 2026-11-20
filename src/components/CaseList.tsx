import type { CollectionCase } from '@/lib/cases'
import { formatEuros } from '@/lib/money'

type CaseListProps = {
  cases: CollectionCase[]
  selectedId: string
  onSelect: (caseId: string) => void
}

export function CaseList({ cases, selectedId, onSelect }: CaseListProps) {
  return (
    <nav aria-label="Reacties">
      {/* a row to swipe through on a phone, a column next to the case from lg */}
      <ul className="-mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-2 lg:mx-0 lg:grid lg:overflow-visible lg:px-0 lg:pb-0">
        {cases.map((collectionCase) => (
          <li key={collectionCase.id} className="w-60 shrink-0 snap-start lg:w-auto">
            <CaseButton
              collectionCase={collectionCase}
              isSelected={collectionCase.id === selectedId}
              onSelect={onSelect}
            />
          </li>
        ))}
      </ul>
    </nav>
  )
}

type CaseButtonProps = {
  collectionCase: CollectionCase
  isSelected: boolean
  onSelect: (caseId: string) => void
}

function CaseButton({ collectionCase, isSelected, onSelect }: CaseButtonProps) {
  const background = isSelected ? 'bg-chosen' : 'bg-surface hover:bg-chosen/50'
  return (
    <button
      type="button"
      aria-current={isSelected ? 'true' : undefined}
      onClick={() => onSelect(collectionCase.id)}
      className={`block h-full w-full rounded-xl p-4 text-left transition-colors ${background}`}
    >
      <span className="flex items-baseline justify-between gap-3">
        <span className="truncate font-medium">{collectionCase.debtorName}</span>
        <span className="shrink-0 text-sm tabular-nums">{formatEuros(collectionCase.amountCents)}</span>
      </span>
      <span className="mt-1 block truncate text-sm text-ink-soft">{collectionCase.creditor}</span>
      <span className="mt-2 hidden text-sm text-ink-soft lg:line-clamp-2">{collectionCase.message}</span>
    </button>
  )
}
