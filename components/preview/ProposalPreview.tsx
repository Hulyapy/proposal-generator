'use client'

import { ProposalData, GeneratedSections } from '@/lib/types'
import { PreviewHeader } from './PreviewHeader'
import { ExecutiveSummary } from './sections/ExecutiveSummary'
import { WhatWeHeard } from './sections/WhatWeHeard'
import { TheOpportunity } from './sections/TheOpportunity'
import { WhatWePropose } from './sections/WhatWePropose'
import { BusinessCase } from './sections/BusinessCase'
import { Investment } from './sections/Investment'
import { NextSteps } from './sections/NextSteps'
import { PreviewSection } from './PreviewSection'
import { SectionSkeleton } from './SectionSkeleton'

// A4 portrait: 794×1123px  |  A4 landscape: 1123×794px  (at 96 dpi)
const PORTRAIT_W = 794
const LANDSCAPE_W = 1123
const LANDSCAPE_H = 794

type Props = {
  data: ProposalData
  generatedSections?: GeneratedSections | null
  isGenerating?: boolean
}

export function ProposalPreview({ data, generatedSections, isGenerating = false }: Props) {
  const onePager = data.onePagerMode

  if (onePager) {
    const execText =
      generatedSections?.executiveSummary ||
      `Thank you for taking the time to meet with ${data.myCompanyName || 'us'}. Following our discovery conversation${data.clientName ? ` with ${data.clientName}` : ''}, we have a clear picture of where ${data.companyName || 'your organisation'} is today and where you want to go.`

    return (
      <div
        id="proposal-preview"
        className="bg-white shadow-2xl"
        style={{
          width: LANDSCAPE_W,
          height: LANDSCAPE_H,
          padding: '40px 60px',
          fontFamily: 'Inter, sans-serif',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Compact header row */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-200">
          <div className="flex items-center gap-4">
            {data.logoUrl && (
              <img src={data.logoUrl} alt="logo" className="h-7 w-auto object-contain" />
            )}
            <div>
              <p className="text-[9px] text-zinc-400 uppercase tracking-widest leading-none mb-0.5">
                Proposal prepared for
              </p>
              <h1 className="text-xl font-extrabold text-zinc-900 leading-tight">
                {data.companyName || 'Your Client'}
              </h1>
              {data.clientName && (
                <p className="text-[10px] text-zinc-500">
                  Attn: {data.clientName}{data.attendeeNames ? ` · ${data.attendeeNames}` : ''}
                </p>
              )}
            </div>
          </div>
          <div className="text-right">
            {data.myCompanyName && (
              <p className="text-[10px] font-semibold text-zinc-500 tracking-wide">
                {data.myCompanyName}
              </p>
            )}
            <p className="text-[9px] text-zinc-400">
              {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          </div>
        </div>

        {/* Two-column body */}
        <div className="flex gap-6 flex-1 min-h-0">
          {/* Left col: value summary */}
          <div className="flex flex-col gap-4" style={{ flex: '0 0 340px' }}>
            <PreviewSection title="Value Summary" brandColor={data.brandColor} compact>
              {isGenerating ? (
                <SectionSkeleton lines={4} />
              ) : (
                <p className="text-xs text-zinc-600 leading-relaxed">{execText}</p>
              )}
            </PreviewSection>

            <NextSteps
              timeline={data.timeline}
              brandColor={data.brandColor}
              compact
              generatedContent={generatedSections?.nextSteps}
              isGenerating={isGenerating}
            />
          </div>

          {/* Right col: pricing tiers */}
          <div className="flex flex-col flex-1 min-w-0">
            <Investment
              pricingTiers={data.pricingTiers}
              brandColor={data.brandColor}
              compact
              generatedContent={generatedSections?.investment}
              isGenerating={isGenerating}
            />
          </div>
        </div>
      </div>
    )
  }

  // ── Portrait / full proposal ──────────────────────────────────────────────
  return (
    <div
      id="proposal-preview"
      className="bg-white shadow-2xl"
      style={{
        width: PORTRAIT_W,
        minHeight: 1123,
        padding: '96px 120px',
        fontFamily: 'Inter, sans-serif',
      }}
    >
      <PreviewHeader data={data} compact={false} />

      <ExecutiveSummary
        clientName={data.clientName}
        companyName={data.companyName}
        myCompanyName={data.myCompanyName}
        brandColor={data.brandColor}
        compact={false}
        generatedContent={generatedSections?.executiveSummary}
        isGenerating={isGenerating}
      />

      <WhatWeHeard
        discoveryNotes={data.discoveryNotes}
        brandColor={data.brandColor}
        compact={false}
        generatedContent={generatedSections?.whatWeHeard}
        isGenerating={isGenerating}
      />

      <TheOpportunity
        companyName={data.companyName}
        brandColor={data.brandColor}
        compact={false}
        generatedContent={generatedSections?.theOpportunity}
        isGenerating={isGenerating}
      />

      <WhatWePropose
        scope={data.scope}
        brandColor={data.brandColor}
        compact={false}
        generatedContent={generatedSections?.whatWePropose}
        isGenerating={isGenerating}
      />

      <BusinessCase
        companyName={data.companyName}
        brandColor={data.brandColor}
        compact={false}
        generatedContent={generatedSections?.businessCase}
        isGenerating={isGenerating}
      />

      <Investment
        pricingTiers={data.pricingTiers}
        brandColor={data.brandColor}
        compact={false}
        generatedContent={generatedSections?.investment}
        isGenerating={isGenerating}
      />

      <NextSteps
        timeline={data.timeline}
        brandColor={data.brandColor}
        compact={false}
        generatedContent={generatedSections?.nextSteps}
        isGenerating={isGenerating}
      />
    </div>
  )
}
