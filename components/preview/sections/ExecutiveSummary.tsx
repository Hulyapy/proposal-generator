import { PreviewSection } from '../PreviewSection'
import { SectionSkeleton } from '../SectionSkeleton'

type Props = {
  clientName: string
  companyName: string
  myCompanyName: string
  brandColor: string
  compact?: boolean
  generatedContent?: string
  isGenerating?: boolean
}

export function ExecutiveSummary({ clientName, companyName, myCompanyName, brandColor, compact, generatedContent, isGenerating }: Props) {
  const client = companyName || 'your organisation'
  const agency = myCompanyName || 'us'
  const textClass = compact ? 'text-xs text-zinc-600 leading-relaxed' : 'text-sm text-zinc-600 leading-relaxed'

  return (
    <PreviewSection title="Executive Summary" brandColor={brandColor} compact={compact}>
      {isGenerating ? (
        <SectionSkeleton lines={3} />
      ) : generatedContent ? (
        <p className={textClass}>{generatedContent}</p>
      ) : (
        <p className={textClass}>
          Thank you for taking the time to meet with {agency}. Following our discovery conversation
          {clientName ? ` with ${clientName}` : ''}, we have a clear picture of where {client} is today
          and where you want to go. This proposal outlines our recommended approach, the investment
          required, and the outcomes you can expect.
        </p>
      )}
    </PreviewSection>
  )
}
