import type { AnalyzeResult } from '@/lib/analysis'
import { formatDay } from '@/lib/dates'
import { CATEGORY_LABELS, PRIORITY_LABELS } from '@/lib/labels'
import { Fact } from './Fact'
import { ModelInputView } from './ModelInputView'
import { PaymentPlanTable } from './PaymentPlanTable'
import { ReplyEditor } from './ReplyEditor'

export function AnalysisView({ result }: { result: AnalyzeResult }) {
  const { analysis, paymentPlan } = result
  return (
    <div className="grid gap-10 motion-safe:animate-fade-in">
      {result.source === 'saved' && (
        <p className="text-sm text-ink-soft">De live analyse lukte nu niet, dit is een eerder opgeslagen analyse.</p>
      )}
      {/* first, because whether a person has to decide matters more than anything below it */}
      {analysis.needsHuman && <HumanCheck reason={analysis.humanReason} />}
      <dl className="grid gap-6 sm:grid-cols-2">
        <Fact label="Soort reactie" value={CATEGORY_LABELS[analysis.category]} isEmphasized />
        <Fact
          label="Prioriteit"
          value={PRIORITY_LABELS[analysis.priority]}
          detail={analysis.priorityReason}
          isEmphasized
        />
        <Fact label="Samenvatting" value={analysis.summary} isWide />
        <Fact label="Volgende stap" value={analysis.nextStep} isWide />
        {analysis.promisedDate && <Fact label="Belooft te betalen op" value={formatDay(analysis.promisedDate)} />}
      </dl>
      {paymentPlan && <PaymentPlanTable plan={paymentPlan} />}
      <ReplyEditor key={result.reply} initialReply={result.reply} />
      <ModelInputView result={result} />
    </div>
  )
}

function HumanCheck({ reason }: { reason: string | null }) {
  return (
    <div className="rounded-xl bg-attention p-4 sm:p-5">
      <p className="font-semibold">Eerst kijkt een medewerker</p>
      {reason && <p className="mt-1">{reason}</p>}
    </div>
  )
}
