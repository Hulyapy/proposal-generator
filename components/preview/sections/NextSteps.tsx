import { PreviewSection } from '../PreviewSection'
import { SectionSkeleton } from '../SectionSkeleton'

type Props = {
  timeline: string
  brandColor: string
  compact?: boolean
  generatedContent?: string
  isGenerating?: boolean
}

const DEFAULT_STEPS = [
  'Review this proposal and share with your team',
  'Schedule a follow-up call to answer any questions',
  'Sign the agreement and get started',
]

export function NextSteps({ timeline, brandColor, compact, generatedContent, isGenerating }: Props) {
  const timelineLines = timeline ? timeline.split('\n').filter((l) => l.trim()) : []

  if (isGenerating) {
    return (
      <PreviewSection title="Next Steps" brandColor={brandColor} compact={compact}>
        <SectionSkeleton lines={3} />
      </PreviewSection>
    )
  }

  if (generatedContent) {
    const steps = generatedContent.split('\n').filter((l) => l.trim())
    return (
      <PreviewSection title="Next Steps" brandColor={brandColor} compact={compact}>
        <div className="space-y-1.5">
          {steps.map((step, i) => {
            const clean = step.replace(/^\d+\.\s*/, '')
            return (
              <div key={i} className="flex items-start gap-2.5">
                <div
                  className={compact ? 'w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5' : 'w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5'}
                  style={{ backgroundColor: brandColor }}
                >
                  <span className={compact ? 'text-[8px] text-white font-bold' : 'text-[10px] text-white font-bold'}>{i + 1}</span>
                </div>
                <p className={compact ? 'text-xs text-zinc-600 leading-snug' : 'text-sm text-zinc-600 leading-snug'}>{clean}</p>
              </div>
            )
          })}
        </div>
      </PreviewSection>
    )
  }

  return (
    <PreviewSection title="Next Steps" brandColor={brandColor} compact={compact}>
      <div className="space-y-3">
        {timeline ? (
          <div className="space-y-1.5">
            {timelineLines.map((line, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <div
                  className={compact ? 'w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5' : 'w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5'}
                  style={{ backgroundColor: brandColor }}
                >
                  <span className={compact ? 'text-[8px] text-white font-bold' : 'text-[10px] text-white font-bold'}>{i + 1}</span>
                </div>
                <p className={compact ? 'text-xs text-zinc-600 leading-snug' : 'text-sm text-zinc-600 leading-snug'}>{line}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-1.5">
            {DEFAULT_STEPS.map((step, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <div
                  className={compact ? 'w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5' : 'w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5'}
                  style={{ backgroundColor: brandColor }}
                >
                  <span className={compact ? 'text-[8px] text-white font-bold' : 'text-[10px] text-white font-bold'}>{i + 1}</span>
                </div>
                <p className={compact ? 'text-xs text-zinc-400 leading-snug italic' : 'text-sm text-zinc-400 leading-snug italic'}>{step}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </PreviewSection>
  )
}
