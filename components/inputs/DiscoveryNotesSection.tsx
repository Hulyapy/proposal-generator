'use client'

import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { ProposalData } from '@/lib/types'

type Props = {
  data: ProposalData
  set: <K extends keyof ProposalData>(key: K, value: ProposalData[K]) => void
}

export function DiscoveryNotesSection({ data, set }: Props) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor="discoveryNotes" className="text-zinc-300 text-xs font-medium uppercase tracking-widest">
        Call Notes
      </Label>
      <Textarea
        id="discoveryNotes"
        value={data.discoveryNotes}
        onChange={(e) => set('discoveryNotes', e.target.value)}
        placeholder="Paste your discovery call notes here..."
        rows={10}
        className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-600 focus-visible:ring-blue-500 resize-y font-mono text-sm"
      />
    </div>
  )
}
