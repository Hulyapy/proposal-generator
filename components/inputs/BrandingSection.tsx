'use client'

import { useRef } from 'react'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { ProposalData } from '@/lib/types'
import { Upload, X } from 'lucide-react'

type Props = {
  data: ProposalData
  set: <K extends keyof ProposalData>(key: K, value: ProposalData[K]) => void
}

export function BrandingSection({ data, set }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null)

  function handleLogoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      set('logoUrl', ev.target?.result as string)
    }
    reader.readAsDataURL(file)
  }

  return (
    <div className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="myCompanyName" className="text-zinc-300 text-xs font-medium uppercase tracking-widest">
          My Company Name
        </Label>
        <Input
          id="myCompanyName"
          value={data.myCompanyName}
          onChange={(e) => set('myCompanyName', e.target.value)}
          placeholder="Your Agency Ltd"
          className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-600 focus-visible:ring-blue-500"
        />
      </div>

      <div className="space-y-1.5">
        <Label className="text-zinc-300 text-xs font-medium uppercase tracking-widest">Logo</Label>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleLogoUpload}
          className="hidden"
        />
        {data.logoUrl ? (
          <div className="flex items-center gap-3">
            <img
              src={data.logoUrl}
              alt="Logo preview"
              className="h-10 w-auto max-w-[120px] object-contain bg-white rounded p-1"
            />
            <button
              onClick={() => {
                set('logoUrl', null)
                if (fileInputRef.current) fileInputRef.current.value = ''
              }}
              className="text-zinc-500 hover:text-red-400 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <Button
            variant="outline"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
            className="border-dashed border-zinc-600 bg-transparent text-zinc-400 hover:bg-zinc-800 hover:text-white w-full"
          >
            <Upload className="h-4 w-4 mr-2" />
            Upload logo
          </Button>
        )}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="brandColor" className="text-zinc-300 text-xs font-medium uppercase tracking-widest">
          Brand Colour
        </Label>
        <div className="flex items-center gap-3">
          <input
            id="brandColor"
            type="color"
            value={data.brandColor}
            onChange={(e) => set('brandColor', e.target.value)}
            className="h-9 w-9 cursor-pointer rounded border border-zinc-700 bg-transparent p-0.5"
          />
          <Input
            value={data.brandColor}
            onChange={(e) => set('brandColor', e.target.value)}
            placeholder="#0071E3"
            className="bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-600 focus-visible:ring-blue-500 font-mono text-sm"
          />
        </div>
      </div>
    </div>
  )
}
