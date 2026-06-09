type Props = {
  lines?: number
}

export function SectionSkeleton({ lines = 3 }: Props) {
  const widths = ['w-full', 'w-5/6', 'w-4/5', 'w-3/4', 'w-11/12']
  return (
    <div className="space-y-2 animate-pulse">
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className={`h-3 rounded bg-zinc-200 ${widths[i % widths.length]}`}
        />
      ))}
    </div>
  )
}
