'use client'

import { useId, useState } from 'react'
import { PLACEHOLDERS } from '@/lib/placeholders'
import { CopyButton } from './CopyButton'

// only for browsers without field-sizing, the others grow the field with its text
const REPLY_ROWS = 12

export function ReplyEditor({ initialReply }: { initialReply: string }) {
  const [reply, setReply] = useState(initialReply)
  const replyId = useId()
  return (
    <section>
      <div className="flex items-center justify-between gap-4">
        <label htmlFor={replyId} className="font-semibold">
          Concept-antwoord
        </label>
        <CopyButton text={reply} />
      </div>
      <textarea
        id={replyId}
        value={reply}
        onChange={(event) => setReply(event.target.value)}
        rows={REPLY_ROWS}
        className="mt-3 field-sizing-content max-h-[36rem] min-h-48 w-full resize-y rounded-xl bg-paper p-4 leading-relaxed"
      />
      {reply.includes(PLACEHOLDERS.paymentLink) && (
        <p className="mt-2 text-sm text-ink-soft">{PLACEHOLDERS.paymentLink} vult het platform zelf in.</p>
      )}
    </section>
  )
}
