import Anthropic from '@anthropic-ai/sdk'
import { NextRequest, NextResponse } from 'next/server'
import { ProposalData, GeneratedSections } from '@/lib/types'

const client = new Anthropic()

const JSON_SCHEMA = {
  type: 'object' as const,
  properties: {
    executiveSummary: { type: 'string' },
    whatWeHeard: { type: 'string' },
    theOpportunity: { type: 'string' },
    whatWePropose: { type: 'string' },
    businessCase: { type: 'string' },
    investment: { type: 'string' },
    nextSteps: { type: 'string' },
  },
  required: [
    'executiveSummary',
    'whatWeHeard',
    'theOpportunity',
    'whatWePropose',
    'businessCase',
    'investment',
    'nextSteps',
  ],
}

export async function POST(req: NextRequest) {
  try {
    const data: ProposalData = await req.json()

    const tiersText = data.pricingTiers.length
      ? data.pricingTiers
          .map(
            (t) =>
              `Tier: ${t.name || '[unnamed]'} — ${t.price || '[price TBC]'}\n${t.bullets.filter(Boolean).map((b) => `  • ${b}`).join('\n')}`
          )
          .join('\n\n')
      : '[No pricing tiers provided]'

    const prompt = `You are a professional proposal writer. Your job is to write the content sections for a client proposal.

CRITICAL RULE: Use ONLY information explicitly stated in the discovery notes and other inputs below. Do NOT invent metrics, percentages, revenue figures, timelines, or any claims not present in the notes. Where information is missing or insufficient, write [TO FILL] as a placeholder.

---
CLIENT INFO
Client name: ${data.clientName || '[TO FILL]'}
Company name: ${data.companyName || '[TO FILL]'}
Attendees: ${data.attendeeNames || '[TO FILL]'}
Our company name: ${data.myCompanyName || '[TO FILL]'}

DISCOVERY NOTES (primary source — use this above all else)
${data.discoveryNotes || '[No discovery notes provided — use [TO FILL] for all content sections]'}

OFFER DETAILS
Scope: ${data.scope || '[TO FILL]'}

Pricing tiers:
${tiersText}

Timeline: ${data.timeline || '[TO FILL]'}
---

Write each section as flowing prose (2–4 sentences each, professional tone). Return JSON only — no markdown, no commentary.

Section guidance:
- executiveSummary: Warm opener referencing the meeting and what was learned. Introduce the proposal.
- whatWeHeard: Summarise the challenges and goals mentioned in the discovery notes as bullet-point items formatted as "• Point one\n• Point two".
- theOpportunity: Frame the business opportunity based on what was heard. Be specific to what's in the notes.
- whatWePropose: Describe the solution and approach based on the scope. Be specific.
- businessCase: Explain the ROI and business value. Only use figures or metrics from the notes — otherwise use [TO FILL].
- investment: Summarise the pricing tiers and what's included. Reference tier names and prices from the offer.
- nextSteps: List the concrete next steps as numbered items: "1. Step one\n2. Step two\n3. Step three"`

    const response = await client.messages.create({
      model: 'claude-opus-4-8',
      max_tokens: 2000,
      thinking: { type: 'adaptive' },
      output_config: {
        format: {
          type: 'json_schema',
          schema: JSON_SCHEMA,
        },
      },
      messages: [{ role: 'user', content: prompt }],
    })

    const textBlock = response.content.find((b) => b.type === 'text')
    if (!textBlock || textBlock.type !== 'text') {
      return NextResponse.json({ error: 'No text output from model' }, { status: 500 })
    }

    const sections: GeneratedSections = JSON.parse(textBlock.text)
    return NextResponse.json(sections)
  } catch (err) {
    console.error('[generate]', err)
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
