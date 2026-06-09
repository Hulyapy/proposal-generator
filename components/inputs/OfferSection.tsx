'use client'

import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { ProposalData, PricingTier } from '@/lib/types'
import { Plus, Trash2, X } from 'lucide-react'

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

export function OfferSection({
  data,
  set,
  addTier,
  removeTier,
  updateTier,
  updateTierBullet,
  addTierBullet,
  removeTierBullet,
}: Props) {
  return (
    <div className="space-y-5">
      <div className="space-y-1.5">
        <Label htmlFor="scope" className="text-zinc-300 text-xs font-medium uppercase tracking-widest">
          Scope
        </Label>
        <Textarea
          id="scope"
          value={data.scope}
          onChange={(e) => set('scope', e.target.value)}
          placeholder="Describe the scope of work..."
          rows={4}
          className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-600 focus-visible:ring-blue-500 resize-none"
        />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label className="text-zinc-300 text-xs font-medium uppercase tracking-widest">
            Pricing Tiers
          </Label>
          <Button
            size="sm"
            variant="ghost"
            onClick={addTier}
            className="h-7 px-2 text-zinc-400 hover:text-white hover:bg-zinc-700"
          >
            <Plus className="h-3.5 w-3.5 mr-1" />
            Add tier
          </Button>
        </div>

        {data.pricingTiers.map((tier) => (
          <div key={tier.id} className="bg-zinc-800 border border-zinc-700 rounded-lg p-3 space-y-3">
            <div className="flex items-center gap-2">
              <Input
                value={tier.name}
                onChange={(e) => updateTier(tier.id, { name: e.target.value })}
                placeholder="Tier name"
                className="bg-zinc-900 border-zinc-600 text-white placeholder:text-zinc-600 text-sm h-8 focus-visible:ring-blue-500"
              />
              <Input
                value={tier.price}
                onChange={(e) => updateTier(tier.id, { price: e.target.value })}
                placeholder="£0"
                className="bg-zinc-900 border-zinc-600 text-white placeholder:text-zinc-600 text-sm h-8 w-24 focus-visible:ring-blue-500"
              />
              {data.pricingTiers.length > 1 && (
                <button
                  onClick={() => removeTier(tier.id)}
                  className="text-zinc-500 hover:text-red-400 transition-colors shrink-0"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex items-center justify-between">
              <label
                htmlFor={`recommended-${tier.id}`}
                className="text-zinc-400 text-xs cursor-pointer select-none"
              >
                Mark as Recommended
              </label>
              <Switch
                id={`recommended-${tier.id}`}
                checked={tier.recommended}
                onCheckedChange={(val) => updateTier(tier.id, { recommended: val })}
                className="data-[state=checked]:bg-blue-600 scale-75 origin-right"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-zinc-500 text-[10px] uppercase tracking-wider">Included</Label>
              {tier.bullets.map((bullet, idx) => (
                <div key={idx} className="flex items-center gap-1.5">
                  <span className="text-zinc-500 text-xs">•</span>
                  <Input
                    value={bullet}
                    onChange={(e) => updateTierBullet(tier.id, idx, e.target.value)}
                    placeholder="Feature or deliverable"
                    className="bg-zinc-900 border-zinc-600 text-white placeholder:text-zinc-600 text-xs h-7 focus-visible:ring-blue-500"
                  />
                  {tier.bullets.length > 1 && (
                    <button
                      onClick={() => removeTierBullet(tier.id, idx)}
                      className="text-zinc-600 hover:text-red-400 transition-colors shrink-0"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={() => addTierBullet(tier.id)}
                className="text-zinc-500 hover:text-zinc-300 text-xs flex items-center gap-1 transition-colors mt-1"
              >
                <Plus className="h-3 w-3" />
                Add point
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="timeline" className="text-zinc-300 text-xs font-medium uppercase tracking-widest">
          Timeline
        </Label>
        <Textarea
          id="timeline"
          value={data.timeline}
          onChange={(e) => set('timeline', e.target.value)}
          placeholder="e.g. Kick-off week 1, delivery week 6..."
          rows={3}
          className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-600 focus-visible:ring-blue-500 resize-none"
        />
      </div>
    </div>
  )
}
