import { ProposalData } from '@/lib/types'

type Props = {
  data: ProposalData
  compact?: boolean
}

export function PreviewHeader({ data, compact }: Props) {
  const today = new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <div className={compact ? 'mb-5' : 'mb-10'}>
      <div className="flex items-start justify-between mb-4">
        {data.logoUrl ? (
          <img
            src={data.logoUrl}
            alt="Company logo"
            className={compact ? 'h-8 w-auto max-w-[100px] object-contain' : 'h-12 w-auto max-w-[160px] object-contain'}
          />
        ) : (
          <div />
        )}
        {data.myCompanyName && (
          <span
            className={compact ? 'text-xs font-semibold text-zinc-500 tracking-wide' : 'text-sm font-semibold text-zinc-500 tracking-wide'}
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            {data.myCompanyName}
          </span>
        )}
      </div>

      <div
        className={compact ? 'border-b border-zinc-200 pb-3' : 'border-b border-zinc-200 pb-6'}
      >
        <p className={compact ? 'text-[10px] text-zinc-400 mb-1 uppercase tracking-widest' : 'text-xs text-zinc-400 mb-1.5 uppercase tracking-widest'}>
          Proposal prepared for
        </p>
        <h1
          className={compact ? 'text-xl font-bold text-zinc-900 leading-tight' : 'text-4xl font-bold text-zinc-900 leading-tight'}
          style={{ fontFamily: 'Inter, sans-serif' }}
        >
          {data.companyName || 'Your Client'}
        </h1>
        {data.clientName && (
          <p className={compact ? 'text-xs text-zinc-500 mt-0.5' : 'text-sm text-zinc-500 mt-1'}>
            Attn: {data.clientName}
            {data.attendeeNames && ` · ${data.attendeeNames}`}
          </p>
        )}
        <p className={compact ? 'text-[10px] text-zinc-400 mt-1' : 'text-xs text-zinc-400 mt-2'}>
          {today}
        </p>
      </div>
    </div>
  )
}
