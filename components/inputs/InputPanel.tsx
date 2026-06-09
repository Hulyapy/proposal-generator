'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { ProposalData, PricingTier } from '@/lib/types'
import { ClientInfoSection } from './ClientInfoSection'
import { DiscoveryNotesSection } from './DiscoveryNotesSection'
import { OfferSection } from './OfferSection'
import { BrandingSection } from './BrandingSection'

type SectionKey = 'client' | 'discovery' | 'offer' | 'branding'

type Props = {
  data: ProposalData
  set: <K extends keyof ProposalData>(key: K, value: ProposalData[K]) => void
  addTier: () => void
  removeTier: (id: string) => void
  updateTier: (id: string, patch: Partial<Omit<PricingTier, 'id'>>) => void
  updateTierBullet: (tierId: string, idx: number, value: string) => void
  addTierBullet: (tierId: string) => void
  removeTierBullet: (tierId: string, idx: number) => void
}

function Section({
  title,
  sectionKey,
  open,
  onToggle,
  children,
}: {
  title: string
  sectionKey: SectionKey
  open: boolean
  onToggle: (k: SectionKey) => void
  children: React.ReactNode
}) {
  return (
    <div className="border-b border-zinc-800">
      <button
        onClick={() => onToggle(sectionKey)}
        className="w-full flex items-center justify-between px-5 py-3.5 text-left hover:bg-zinc-800/50 transition-colors"
      >
        <span className="text-xs font-semibold text-zinc-300 uppercase tracking-widest">{title}</span>
        <ChevronDown
          className={`h-4 w-4 text-zinc-500 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && <div className="px-5 pb-5 pt-1">{children}</div>}
    </div>
  )
}

export function InputPanel({
  data,
  set,
  addTier,
  removeTier,
  updateTier,
  updateTierBullet,
  addTierBullet,
  removeTierBullet,
}: Props) {
  const [openSections, setOpenSections] = useState<Set<SectionKey>>(
    new Set(['client', 'discovery', 'offer', 'branding'])
  )

  function toggle(key: SectionKey) {
    setOpenSections((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  return (
    <div className="flex flex-col h-full">
      <div className="px-5 py-4 border-b border-zinc-800">
        <h1 className="text-white font-semibold text-sm tracking-tight">Proposal Builder</h1>
        <p className="text-zinc-500 text-xs mt-0.5">Fill in the fields to build your proposal</p>
      </div>

      <div className="overflow-y-auto flex-1 pb-20">
        <Section title="Client Info" sectionKey="client" open={openSections.has('client')} onToggle={toggle}>
          <ClientInfoSection data={data} set={set} />
        </Section>

        <Section title="Discovery Notes" sectionKey="discovery" open={openSections.has('discovery')} onToggle={toggle}>
          <DiscoveryNotesSection data={data} set={set} />
        </Section>

        <Section title="Offer" sectionKey="offer" open={openSections.has('offer')} onToggle={toggle}>
          <OfferSection
            data={data}
            set={set}
            addTier={addTier}
            removeTier={removeTier}
            updateTier={updateTier}
            updateTierBullet={updateTierBullet}
            addTierBullet={addTierBullet}
            removeTierBullet={removeTierBullet}
          />
        </Section>

        <Section title="Branding" sectionKey="branding" open={openSections.has('branding')} onToggle={toggle}>
          <BrandingSection data={data} set={set} />
        </Section>
      </div>
    </div>
  )
}
