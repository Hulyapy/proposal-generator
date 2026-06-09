'use client'

import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { Label } from '@/components/ui/label'
import { Sparkles, Download, FileText, Loader2 } from 'lucide-react'

type Props = {
  onePagerMode: boolean
  onToggleOnePager: (val: boolean) => void
  onGenerate: () => void
  isGenerating: boolean
  onDownloadPDF: () => void
  isDownloading: boolean
}

export function BottomToolbar({ onePagerMode, onToggleOnePager, onGenerate, isGenerating, onDownloadPDF, isDownloading }: Props) {
  return (
    <div className="fixed bottom-0 left-0 right-0 h-14 bg-zinc-900 border-t border-zinc-800 flex items-center justify-between px-6 z-50">
      <div className="flex items-center gap-3">
        <Button
          variant="default"
          size="sm"
          disabled={isGenerating}
          onClick={onGenerate}
          className="bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isGenerating ? (
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <Sparkles className="h-4 w-4 mr-2" />
          )}
          {isGenerating ? 'Generating…' : 'Generate from notes'}
        </Button>
        {isGenerating && (
          <span className="text-[10px] text-zinc-400 italic">Claude is writing your proposal…</span>
        )}
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <Switch
            id="one-pager"
            checked={onePagerMode}
            onCheckedChange={onToggleOnePager}
            className="data-[state=checked]:bg-blue-600"
          />
          <Label htmlFor="one-pager" className="text-zinc-400 text-sm cursor-pointer flex items-center gap-1.5">
            <FileText className="h-3.5 w-3.5" />
            One-Pager Mode
          </Label>
        </div>

        <Button
          variant="outline"
          size="sm"
          disabled={isDownloading}
          onClick={onDownloadPDF}
          className="border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:text-white disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isDownloading ? (
            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
          ) : (
            <Download className="h-4 w-4 mr-2" />
          )}
          {isDownloading ? 'Generating PDF…' : 'Download PDF'}
        </Button>
      </div>
    </div>
  )
}
