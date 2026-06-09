import { PreviewSection } from '../PreviewSection'
import { SectionSkeleton } from '../SectionSkeleton'

type Props = {
  discoveryNotes: string
  brandColor: string
  compact?: boolean
  generatedContent?: string
  isGenerating?: boolean
}

export function WhatWeHeard({ discoveryNotes, brandColor, compact, generatedContent, isGenerating }: Props) {
  const textClass = compact ? 'text-xs text-zinc-600 leading-relaxed' : 'text-sm text-zinc-600 leading-relaxed'

  const renderGenerated = (content: string) => {
    const lines = content.split('\n').filter((l) => l.trim())
    return (
      <div className="space-y-1.5">
        {lines.map((line, i) => (
          <p key={i} className={textClass}>{line}</p>
        ))}
      </div>
    )
  }

  const paragraphs = discoveryNotes
    ? discoveryNotes.split('\n').filter((p) => p.trim())
    : ['Your discovery notes will appear here once you paste them in the left panel.']

  return (
    <PreviewSection title="What We Heard" brandColor={brandColor} compact={compact}>
      {isGenerating ? (
        <SectionSkeleton lines={4} />
      ) : generatedContent ? (
        renderGenerated(generatedContent)
      ) : (
        <div className="space-y-2">
          {paragraphs.map((p, i) => (
            <p key={i} className={textClass}>{p}</p>
          ))}
        </div>
      )}
    </PreviewSection>
  )
}
