import { PreviewSection } from '../PreviewSection'
import { SectionSkeleton } from '../SectionSkeleton'

type Props = {
  scope: string
  brandColor: string
  compact?: boolean
  generatedContent?: string
  isGenerating?: boolean
}

export function WhatWePropose({ scope, brandColor, compact, generatedContent, isGenerating }: Props) {
  const textClass = compact ? 'text-xs text-zinc-600 leading-relaxed' : 'text-sm text-zinc-600 leading-relaxed'
  const lines = scope ? scope.split('\n').filter((l) => l.trim()) : []

  return (
    <PreviewSection title="What We Propose" brandColor={brandColor} compact={compact}>
      {isGenerating ? (
        <SectionSkeleton lines={4} />
      ) : generatedContent ? (
        <p className={textClass}>{generatedContent}</p>
      ) : lines.length > 0 ? (
        <div className="space-y-2">
          {lines.map((line, i) => (
            <p key={i} className={textClass}>{line}</p>
          ))}
        </div>
      ) : (
        <p className={compact ? 'text-xs text-zinc-400 italic' : 'text-sm text-zinc-400 italic'}>
          Describe your scope of work in the left panel.
        </p>
      )}
    </PreviewSection>
  )
}
