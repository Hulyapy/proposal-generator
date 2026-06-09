'use client'

import { useState, useCallback } from 'react'
import { ProposalData, PricingTier } from '@/lib/types'

const DEFAULT_TIER: PricingTier = {
  id: '1',
  name: 'Starter',
  price: '',
  bullets: [''],
  recommended: false,
}

const INITIAL_STATE: ProposalData = {
  clientName: '',
  companyName: '',
  attendeeNames: '',
  discoveryNotes: '',
  scope: '',
  pricingTiers: [{ ...DEFAULT_TIER }],
  timeline: '',
  logoUrl: null,
  brandColor: '#0071E3',
  myCompanyName: '',
  onePagerMode: false,
}

export function useProposalState() {
  const [data, setData] = useState<ProposalData>(INITIAL_STATE)

  const set = useCallback(<K extends keyof ProposalData>(key: K, value: ProposalData[K]) => {
    setData((prev) => ({ ...prev, [key]: value }))
  }, [])

  const addTier = useCallback(() => {
    setData((prev) => ({
      ...prev,
      pricingTiers: [
        ...prev.pricingTiers,
        { id: Date.now().toString(), name: '', price: '', bullets: [''], recommended: false },
      ],
    }))
  }, [])

  const removeTier = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      pricingTiers: prev.pricingTiers.filter((t) => t.id !== id),
    }))
  }, [])

  const updateTier = useCallback((id: string, patch: Partial<Omit<PricingTier, 'id'>>) => {
    setData((prev) => ({
      ...prev,
      pricingTiers: prev.pricingTiers.map((t) => (t.id === id ? { ...t, ...patch } : t)),
    }))
  }, [])

  const updateTierBullet = useCallback((tierId: string, idx: number, value: string) => {
    setData((prev) => ({
      ...prev,
      pricingTiers: prev.pricingTiers.map((t) => {
        if (t.id !== tierId) return t
        const bullets = [...t.bullets]
        bullets[idx] = value
        return { ...t, bullets }
      }),
    }))
  }, [])

  const addTierBullet = useCallback((tierId: string) => {
    setData((prev) => ({
      ...prev,
      pricingTiers: prev.pricingTiers.map((t) =>
        t.id === tierId ? { ...t, bullets: [...t.bullets, ''] } : t
      ),
    }))
  }, [])

  const removeTierBullet = useCallback((tierId: string, idx: number) => {
    setData((prev) => ({
      ...prev,
      pricingTiers: prev.pricingTiers.map((t) => {
        if (t.id !== tierId) return t
        const bullets = t.bullets.filter((_, i) => i !== idx)
        return { ...t, bullets: bullets.length ? bullets : [''] }
      }),
    }))
  }, [])

  return {
    data,
    set,
    addTier,
    removeTier,
    updateTier,
    updateTierBullet,
    addTierBullet,
    removeTierBullet,
  }
}
