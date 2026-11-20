// + turns into - when the details open, a cross would read as close
export function PlusIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      className="size-5 shrink-0"
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" className="origin-center group-open:scale-y-0 motion-safe:transition-transform" />
    </svg>
  )
}
