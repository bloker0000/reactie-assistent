type FactProps = {
  label: string
  value: string
  detail?: string | null
  isWide?: boolean
  isEmphasized?: boolean
}

export function Fact({ label, value, detail, isWide = false, isEmphasized = false }: FactProps) {
  return (
    <div className={isWide ? 'sm:col-span-2' : undefined}>
      <dt className="text-sm text-ink-soft">{label}</dt>
      <dd className={isEmphasized ? 'mt-1 text-lg font-semibold' : 'mt-1'}>{value}</dd>
      {detail && <dd className="mt-1 text-sm text-ink-soft">{detail}</dd>}
    </div>
  )
}
