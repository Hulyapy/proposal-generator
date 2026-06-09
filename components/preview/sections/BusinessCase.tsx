import { PreviewSection } from '../PreviewSection'
import { SectionSkeleton } from '../SectionSkeleton'

type Props = {
  companyName: string
  brandColor: string
  compact?: boolean
  generatedContent?: string
  isGenerating?: boolean
}

export function BusinessCase({ companyName, brandColor, compact, generatedContent, isGenerating }: Props) {
  const client = companyName || 'your organisation'
  const textClass = compact ? 'text-xs text-zinc-600 leading-relaxed' : 'text-sm text-zinc-600 leading-relaxed'

  return (
    <PreviewSection title="Business Case" brandColor={brandColor} compact={compact}>
      {isGenerating ? (
        <SectionSkeleton lines={3} />
      ) : generatedContent ? (
        <p className={textClass}>{generatedContent}</p>
      ) : (
        <>
          <p className={textClass}>
            Investing in this engagement will deliver compounding returns for {client}.
            The work outlined above directly addresses the constraints on growth identified in
            our discovery conversation and creates a clear path to measurable outcomes.
          </p>
          <p className={compact ? 'text-xs text-zinc-400 leading-relaxed mt-1.5 italic' : 'text-sm text-zinc-400 leading-relaxed mt-2 italic'}>
            Use &ldquo;Generate from notes&rdquo; to populate ROI metrics and specific business outcomes.
          </p>
        </>
      )}
    </PreviewSection>
  )
}
