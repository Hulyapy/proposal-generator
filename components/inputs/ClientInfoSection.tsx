'use client'

import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { ProposalData } from '@/lib/types'

type Props = {
  data: ProposalData
  set: <K extends keyof ProposalData>(key: K, value: ProposalData[K]) => void
}

export function ClientInfoSection({ data, set }: Props) {
  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="clientName" className="text-zinc-300 text-xs font-medium uppercase tracking-widest">
          Client Name
        </Label>
        <Input
          id="clientName"
          value={data.clientName}
          onChange={(e) => set('clientName', e.target.value)}
          placeholder="Jane Smith"
          className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-600 focus-visible:ring-blue-500"
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="companyName" className="text-zinc-300 text-xs font-medium uppercase tracking-widest">
          Company Name
        </Label>
        <Input
          id="companyName"
          value={data.companyName}
          onChange={(e) => set('companyName', e.target.value)}
          placeholder="Acme Corp"
          className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-600 focus-visible:ring-blue-500"
        />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="attendeeNames" className="text-zinc-300 text-xs font-medium uppercase tracking-widest">
          Attendees
        </Label>
        <Textarea
          id="attendeeNames"
          value={data.attendeeNames}
          onChange={(e) => set('attendeeNames', e.target.value)}
          placeholder="Jane Smith, John Doe, ..."
          rows={3}
          className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-600 focus-visible:ring-blue-500 resize-none"
        />
      </div>
    </div>
  )
}
