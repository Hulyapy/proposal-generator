export type GeneratedSections = {
  executiveSummary: string
  whatWeHeard: string
  theOpportunity: string
  whatWePropose: string
  businessCase: string
  investment: string
  nextSteps: string
}

export type PricingTier = {
  id: string
  name: string
  price: string
  bullets: string[]
  recommended: boolean
}

export type ProposalData = {
  // Client Info
  clientName: string
  companyName: string
  attendeeNames: string
  // Discovery
  discoveryNotes: string
  // Offer
  scope: string
  pricingTiers: PricingTier[]
  timeline: string
  // Branding
  logoUrl: string | null
  brandColor: string
  myCompanyName: string
  // UI state
  onePagerMode: boolean
}
