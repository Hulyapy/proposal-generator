import { PreviewSection } from '../PreviewSection'
import { SectionSkeleton } from '../SectionSkeleton'

type Props = {
  companyName: string
  brandColor: string
  compact?: boolean
  generatedContent?: string
  isGenerating?: boolean
}

export function TheOpportunity({ companyName, brandColor, compact, generatedContent, isGenerating }: Props) {
  const client = companyName || 'your business'
  const textClass = compact ? 'text-xs text-zinc-600 leading-relaxed' : 'text-sm text-zinc-600 leading-relaxed'

  return (
    <PreviewSection title="The Opportunity" brandColor={brandColor} compact={compact}>
      {isGenerating ? (
        <SectionSkeleton lines={3} />
      ) : generatedContent ? (
        <p className={textClass}>{generatedContent}</p>
      ) : (
        <>
          <p className={textClass}>
            Based on our conversation, {client} has a clear opportunity to drive meaningful
            results by addressing the challenges outlined above. Acting now means getting ahead
            of the competition and building a foundation that compounds over time.
          </p>
          <p className={compact ? 'text-xs text-zinc-400 leading-relaxed mt-1.5 italic' : 'text-sm text-zinc-400 leading-relaxed mt-2 italic'}>
            Use &ldquo;Generate from notes&rdquo; to fill this section automatically from your discovery notes.
          </p>
        </>
      )}
    </PreviewSection>
  )
}
