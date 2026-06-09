import { PreviewSection } from '../PreviewSection'
import { SectionSkeleton } from '../SectionSkeleton'
import { PricingTier } from '@/lib/types'

type Props = {
  pricingTiers: PricingTier[]
  brandColor: string
  compact?: boolean
  generatedContent?: string
  isGenerating?: boolean
}

export function Investment({ pricingTiers, brandColor, compact, generatedContent, isGenerating }: Props) {
  const textClass = compact ? 'text-xs text-zinc-600 leading-relaxed' : 'text-sm text-zinc-600 leading-relaxed'

  if (isGenerating) {
    return (
      <PreviewSection title="Investment" brandColor={brandColor} compact={compact}>
        <SectionSkeleton lines={3} />
      </PreviewSection>
    )
  }

  if (generatedContent) {
    return (
      <PreviewSection title="Investment" brandColor={brandColor} compact={compact}>
        <p className={textClass}>{generatedContent}</p>
      </PreviewSection>
    )
  }

  const cols = pricingTiers.length === 1 ? 'grid-cols-1' : pricingTiers.length === 2 ? 'grid-cols-2' : 'grid-cols-3'

  return (
    <PreviewSection title="Investment" brandColor={brandColor} compact={compact}>
      <div className={`grid gap-4 ${compact ? 'gap-3' : ''} ${cols}`}>
        {pricingTiers.map((tier) => {
          const isRec = tier.recommended
          const bullets = tier.bullets.filter((b) => b.trim())

          return (
            <div
              key={tier.id}
              className="relative flex flex-col rounded-xl overflow-hidden"
              style={{
                border: isRec ? `2px solid ${brandColor}` : `1px solid ${brandColor}26`,
                boxShadow: isRec ? `0 0 0 4px ${brandColor}12` : undefined,
              }}
            >
              {/* Recommended pill */}
              {isRec && (
                <div
                  className="flex items-center justify-center py-1"
                  style={{ backgroundColor: brandColor }}
                >
                  <span className="text-white font-semibold tracking-wide" style={{ fontSize: compact ? 8 : 10 }}>
                    RECOMMENDED
                  </span>
                </div>
              )}

              <div className={compact ? 'p-3 flex flex-col flex-1' : 'p-5 flex flex-col flex-1'}>
                {/* Tier name */}
                <p
                  className="font-semibold text-zinc-500 uppercase tracking-widest mb-1"
                  style={{ fontSize: compact ? 9 : 11 }}
                >
                  {tier.name || 'Tier'}
                </p>

                {/* Price */}
                {tier.price ? (
                  <p
                    className="font-extrabold text-zinc-900 leading-none mb-1"
                    style={{ fontSize: compact ? 20 : 28, color: isRec ? brandColor : undefined }}
                  >
                    {tier.price}
                  </p>
                ) : (
                  <p
                    className="font-extrabold text-zinc-300 leading-none mb-1"
                    style={{ fontSize: compact ? 20 : 28 }}
                  >
                    —
                  </p>
                )}

                {/* Divider */}
                <div
                  className={compact ? 'mt-2 mb-2 h-px' : 'mt-3 mb-3 h-px'}
                  style={{ backgroundColor: isRec ? `${brandColor}40` : `${brandColor}20` }}
                />

                {/* Bullet list */}
                {bullets.length > 0 && (
                  <ul className={`space-y-1.5 flex-1 ${compact ? 'space-y-1' : ''}`}>
                    {bullets.map((bullet, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span
                          className="shrink-0 mt-0.5 font-bold"
                          style={{ color: brandColor, fontSize: compact ? 8 : 10 }}
                        >
                          ✓
                        </span>
                        <span
                          className="text-zinc-600 leading-snug"
                          style={{ fontSize: compact ? 9 : 11 }}
                        >
                          {bullet}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </PreviewSection>
  )
}
