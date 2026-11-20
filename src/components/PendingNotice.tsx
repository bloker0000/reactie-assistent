// shows up right away: the model needs a few seconds and a silent screen feels broken
export function PendingNotice() {
  return (
    <div className="grid gap-5">
      <p className="text-ink-soft">Het model leest de reactie. Dit duurt meestal een paar seconden.</p>
      <div aria-hidden="true" className="grid gap-3 motion-safe:animate-pulse">
        <div className="h-6 w-1/2 rounded-lg bg-chosen" />
        <div className="h-4 w-full rounded-lg bg-chosen" />
        <div className="h-4 w-5/6 rounded-lg bg-chosen" />
        <div className="mt-6 h-40 w-full rounded-xl bg-chosen" />
      </div>
    </div>
  )
}
