type Props = {
  title: string
  brandColor: string
  children: React.ReactNode
  compact?: boolean
}

export function PreviewSection({ title, brandColor, children, compact }: Props) {
  return (
    <div className={compact ? 'mb-5' : 'mb-8'}>
      <div className="flex items-center gap-3 mb-3">
        <div className="w-1 rounded-full shrink-0" style={{ backgroundColor: brandColor, height: compact ? 20 : 28 }} />
        <h2
          className={compact ? 'text-sm font-bold tracking-tight text-zinc-800' : 'text-lg font-bold tracking-tight text-zinc-900'}
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          {title}
        </h2>
      </div>
      <div className="pl-4">{children}</div>
    </div>
  )
}
