export default function Badge({ children }: { children: any }) {
  return (
    <span className="inline-flex items-center rounded-full border border-neutral-200 px-2 py-0.5 text-xs text-neutral-600">
      {children}
    </span>
  )
}
