'use client'

import { useState, useRef, useEffect, ReactNode } from 'react'
import { useProposalState } from '@/hooks/useProposalState'
import { InputPanel } from '@/components/inputs/InputPanel'
import { ProposalPreview } from '@/components/preview/ProposalPreview'
import { BottomToolbar } from '@/components/toolbar/BottomToolbar'
import { GeneratedSections } from '@/lib/types'

// A4 portrait: 794px  |  A4 landscape: 1123px
const PORTRAIT_W = 794
const LANDSCAPE_W = 1123

function PreviewScaler({ children, onePager }: { children: ReactNode; onePager: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(1)
  const docW = onePager ? LANDSCAPE_W : PORTRAIT_W

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const update = () => {
      const available = el.clientWidth - 48 // 24px padding each side
      setScale(Math.min(1, available / docW))
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [docW])

  return (
    <div ref={containerRef} className="flex justify-center py-8 px-6">
      <div
        style={{
          width: docW * scale,
          height: 'auto',
        }}
      >
        <div
          style={{
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
            width: docW,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  const {
    data,
    set,
    addTier,
    removeTier,
    updateTier,
    updateTierBullet,
    addTierBullet,
    removeTierBullet,
  } = useProposalState()

  const [generatedSections, setGeneratedSections] = useState<GeneratedSections | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [isDownloading, setIsDownloading] = useState(false)

  async function handleGenerate() {
    setIsGenerating(true)
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) {
        const err = await res.json()
        console.error('Generate error:', err)
        return
      }
      const sections: GeneratedSections = await res.json()
      setGeneratedSections(sections)
    } catch (err) {
      console.error('Generate failed:', err)
    } finally {
      setIsGenerating(false)
    }
  }

  async function handleDownloadPDF() {
    setIsDownloading(true)
    try {
      // Dynamic import keeps react-pdf out of the SSR bundle
      const { pdf } = await import('@react-pdf/renderer')
      const { ProposalPDF } = await import('@/components/pdf/ProposalPDF')
      const { createElement } = await import('react')

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const blob = await pdf(
        createElement(ProposalPDF, { data, generatedSections }) as any
      ).toBlob()

      const clientLabel = data.companyName || data.clientName || 'Client'
      const dateLabel = new Date().toISOString().slice(0, 10) // YYYY-MM-DD
      const filename = `Proposal - ${clientLabel} - ${dateLabel}.pdf`

      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = filename
      a.click()
      URL.revokeObjectURL(url)
    } catch (err) {
      console.error('PDF generation failed:', err)
    } finally {
      setIsDownloading(false)
    }
  }

  return (
    <div className="flex h-screen overflow-hidden" style={{ backgroundColor: '#111113' }}>
      {/* Left pane — inputs */}
      <aside
        className="flex flex-col shrink-0 overflow-hidden border-r border-zinc-800"
        style={{ width: 420, backgroundColor: '#1D1D1F' }}
      >
        <InputPanel
          data={data}
          set={set}
          addTier={addTier}
          removeTier={removeTier}
          updateTier={updateTier}
          updateTierBullet={updateTierBullet}
          addTierBullet={addTierBullet}
          removeTierBullet={removeTierBullet}
        />
      </aside>

      {/* Right pane — live preview */}
      <main className="flex-1 overflow-y-auto pb-14" style={{ backgroundColor: '#F0F0F0' }}>
        <PreviewScaler onePager={data.onePagerMode}>
          <ProposalPreview
            data={data}
            generatedSections={generatedSections}
            isGenerating={isGenerating}
          />
        </PreviewScaler>
      </main>

      {/* Bottom toolbar */}
      <BottomToolbar
        onePagerMode={data.onePagerMode}
        onToggleOnePager={(val) => set('onePagerMode', val)}
        onGenerate={handleGenerate}
        isGenerating={isGenerating}
        onDownloadPDF={handleDownloadPDF}
        isDownloading={isDownloading}
      />
    </div>
  )
}
