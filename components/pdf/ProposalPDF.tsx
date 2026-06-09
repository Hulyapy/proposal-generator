'use client'

import {
  Document,
  Page,
  View,
  Text,
  Image,
  StyleSheet,
  Font,
} from '@react-pdf/renderer'
import { ProposalData, GeneratedSections } from '@/lib/types'

Font.register({
  family: 'Inter',
  fonts: [
    {
      src: 'https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiJ-Ek-_EeA.woff',
      fontWeight: 400,
    },
    {
      src: 'https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuGKYAZ9hiJ-Ek-_EeA.woff',
      fontWeight: 600,
    },
    {
      src: 'https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuFuYAZ9hiJ-Ek-_EeA.woff',
      fontWeight: 700,
    },
    {
      src: 'https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuDyYAZ9hiJ-Ek-_EeA.woff',
      fontWeight: 800,
    },
  ],
})

// ─── Shared styles ───────────────────────────────────────────────────────────

function makeStyles(brandColor: string) {
  return StyleSheet.create({
    // Portrait page
    page: {
      fontFamily: 'Inter',
      fontSize: 10,
      color: '#18181b',
      backgroundColor: '#ffffff',
      paddingTop: 72,
      paddingBottom: 72,
      paddingLeft: 90,
      paddingRight: 90,
    },
    // Landscape page
    pageLandscape: {
      fontFamily: 'Inter',
      fontSize: 9,
      color: '#18181b',
      backgroundColor: '#ffffff',
      paddingTop: 36,
      paddingBottom: 36,
      paddingLeft: 50,
      paddingRight: 50,
    },

    // ── Header (portrait) ──
    headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 },
    logo: { height: 36, objectFit: 'contain', objectPositionX: 0 },
    myCompanyName: { fontSize: 9, fontWeight: 600, color: '#71717a', letterSpacing: 0.5 },
    headerDivider: { borderBottomWidth: 1, borderBottomColor: '#e4e4e7', paddingBottom: 20, marginBottom: 28 },
    preparedFor: { fontSize: 7.5, color: '#a1a1aa', textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 6 },
    clientName: { fontSize: 28, fontWeight: 800, color: '#18181b', lineHeight: 1.1, marginBottom: 4 },
    attn: { fontSize: 9, color: '#71717a', marginBottom: 4 },
    dateText: { fontSize: 8, color: '#a1a1aa' },

    // ── Header (landscape) ──
    lsHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#e4e4e7', paddingBottom: 10, marginBottom: 14 },
    lsLogoWrap: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    lsLogo: { height: 24, objectFit: 'contain', objectPositionX: 0 },
    lsPreparedFor: { fontSize: 6.5, color: '#a1a1aa', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 2 },
    lsClientName: { fontSize: 16, fontWeight: 800, color: '#18181b', lineHeight: 1.1 },
    lsAttn: { fontSize: 7.5, color: '#71717a', marginTop: 1 },
    lsRight: { alignItems: 'flex-end' },
    lsMyCompany: { fontSize: 8, fontWeight: 600, color: '#71717a', letterSpacing: 0.4, marginBottom: 2 },
    lsDate: { fontSize: 7, color: '#a1a1aa' },

    // ── Section ──
    section: { marginBottom: 22 },
    sectionSm: { marginBottom: 14 },
    sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
    sectionHeaderSm: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 6 },
    sectionAccent: { width: 3, height: 20, borderRadius: 2, backgroundColor: brandColor },
    sectionAccentSm: { width: 2.5, height: 14, borderRadius: 2, backgroundColor: brandColor },
    sectionTitle: { fontSize: 13, fontWeight: 700, color: '#18181b' },
    sectionTitleSm: { fontSize: 10, fontWeight: 700, color: '#18181b' },
    sectionBody: { paddingLeft: 11 },
    sectionBodySm: { paddingLeft: 9 },

    // ── Body text ──
    bodyText: { fontSize: 10, color: '#52525b', lineHeight: 1.6 },
    bodyTextSm: { fontSize: 8.5, color: '#52525b', lineHeight: 1.5 },
    bulletRow: { flexDirection: 'row', marginBottom: 4, gap: 6 },
    bulletDot: { fontSize: 10, color: brandColor, fontWeight: 700 },
    bulletText: { fontSize: 10, color: '#52525b', lineHeight: 1.5, flex: 1 },

    // ── Two-column layout (landscape) ──
    lsBody: { flexDirection: 'row', gap: 20, flex: 1 },
    lsLeftCol: { width: 230 },
    lsRightCol: { flex: 1 },

    // ── Investment tiers ──
    tiersRow: { flexDirection: 'row', gap: 10 },
    tierCard: { flex: 1, borderRadius: 8, overflow: 'hidden', borderWidth: 1, borderColor: '#e4e4e7' },
    tierCardRec: { flex: 1, borderRadius: 8, overflow: 'hidden', borderWidth: 2, borderColor: brandColor },
    tierPill: { backgroundColor: brandColor, paddingVertical: 4, alignItems: 'center' },
    tierPillText: { fontSize: 7, fontWeight: 700, color: '#ffffff', letterSpacing: 1 },
    tierBody: { padding: 12 },
    tierBodySm: { padding: 8 },
    tierName: { fontSize: 8, fontWeight: 600, color: '#71717a', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 4 },
    tierNameSm: { fontSize: 7, fontWeight: 600, color: '#71717a', textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 3 },
    tierPrice: { fontSize: 22, fontWeight: 800, color: '#18181b', lineHeight: 1, marginBottom: 2 },
    tierPriceSm: { fontSize: 16, fontWeight: 800, color: '#18181b', lineHeight: 1, marginBottom: 2 },
    tierDivider: { borderBottomWidth: 1, borderBottomColor: '#e4e4e7', marginVertical: 8 },
    tierDividerSm: { borderBottomWidth: 1, borderBottomColor: '#e4e4e7', marginVertical: 5 },
    tierBulletRow: { flexDirection: 'row', gap: 5, marginBottom: 3 },
    tierCheck: { fontSize: 8, fontWeight: 700, color: brandColor, marginTop: 1 },
    tierCheckSm: { fontSize: 7, fontWeight: 700, color: brandColor, marginTop: 1 },
    tierBulletText: { fontSize: 8.5, color: '#52525b', lineHeight: 1.4, flex: 1 },
    tierBulletTextSm: { fontSize: 7.5, color: '#52525b', lineHeight: 1.35, flex: 1 },

    // ── Next steps ──
    stepRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, marginBottom: 6 },
    stepRowSm: { flexDirection: 'row', alignItems: 'flex-start', gap: 6, marginBottom: 5 },
    stepCircle: { width: 16, height: 16, borderRadius: 8, backgroundColor: brandColor, alignItems: 'center', justifyContent: 'center', marginTop: 1 },
    stepCircleSm: { width: 13, height: 13, borderRadius: 7, backgroundColor: brandColor, alignItems: 'center', justifyContent: 'center', marginTop: 1 },
    stepNum: { fontSize: 7.5, fontWeight: 700, color: '#ffffff' },
    stepNumSm: { fontSize: 6, fontWeight: 700, color: '#ffffff' },
    stepText: { fontSize: 10, color: '#52525b', lineHeight: 1.5, flex: 1 },
    stepTextSm: { fontSize: 8, color: '#52525b', lineHeight: 1.4, flex: 1 },
  })
}

// ─── Shared sub-components ───────────────────────────────────────────────────

type S = ReturnType<typeof makeStyles>

function SectionHeader({ title, small, styles }: { title: string; small?: boolean; styles: S }) {
  return (
    <View style={small ? styles.sectionHeaderSm : styles.sectionHeader}>
      <View style={small ? styles.sectionAccentSm : styles.sectionAccent} />
      <Text style={small ? styles.sectionTitleSm : styles.sectionTitle}>{title}</Text>
    </View>
  )
}

function BodyText({ text, small, styles }: { text: string; small?: boolean; styles: S }) {
  return <Text style={small ? styles.bodyTextSm : styles.bodyText}>{text}</Text>
}

function TierCards({
  tiers,
  brandColor,
  small,
  styles,
}: {
  tiers: ProposalData['pricingTiers']
  brandColor: string
  small?: boolean
  styles: S
}) {
  return (
    <View style={styles.tiersRow}>
      {tiers.map((tier) => {
        const isRec = tier.recommended
        const bullets = tier.bullets.filter((b) => b.trim())
        return (
          <View key={tier.id} style={isRec ? styles.tierCardRec : styles.tierCard}>
            {isRec && (
              <View style={styles.tierPill}>
                <Text style={styles.tierPillText}>RECOMMENDED</Text>
              </View>
            )}
            <View style={small ? styles.tierBodySm : styles.tierBody}>
              <Text style={small ? styles.tierNameSm : styles.tierName}>{tier.name || 'Tier'}</Text>
              <Text
                style={
                  small
                    ? { ...styles.tierPriceSm, ...(isRec ? { color: brandColor } : {}) }
                    : { ...styles.tierPrice, ...(isRec ? { color: brandColor } : {}) }
                }
              >
                {tier.price || '—'}
              </Text>
              <View style={small ? styles.tierDividerSm : styles.tierDivider} />
              {bullets.map((bullet, i) => (
                <View key={i} style={styles.tierBulletRow}>
                  <Text style={small ? styles.tierCheckSm : styles.tierCheck}>✓</Text>
                  <Text style={small ? styles.tierBulletTextSm : styles.tierBulletText}>{bullet}</Text>
                </View>
              ))}
            </View>
          </View>
        )
      })}
    </View>
  )
}

function StepList({
  lines,
  small,
  styles,
}: {
  lines: string[]
  small?: boolean
  styles: S
}) {
  return (
    <View>
      {lines.map((step, i) => (
        <View key={i} style={small ? styles.stepRowSm : styles.stepRow}>
          <View style={small ? styles.stepCircleSm : styles.stepCircle}>
            <Text style={small ? styles.stepNumSm : styles.stepNum}>{i + 1}</Text>
          </View>
          <Text style={small ? styles.stepTextSm : styles.stepText}>
            {step.replace(/^\d+\.\s*/, '')}
          </Text>
        </View>
      ))}
    </View>
  )
}

// ─── Main document ───────────────────────────────────────────────────────────

type Props = {
  data: ProposalData
  generatedSections: GeneratedSections | null
}

export function ProposalPDF({ data, generatedSections }: Props) {
  const styles = makeStyles(data.brandColor)
  const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
  const gs = generatedSections
  const tiers = data.pricingTiers

  // Resolve content: generated → raw input → placeholder
  const execSummary =
    gs?.executiveSummary ||
    `Thank you for taking the time to meet with ${data.myCompanyName || 'us'}. Following our discovery conversation${data.clientName ? ` with ${data.clientName}` : ''}, we have a clear picture of where ${data.companyName || 'your organisation'} is today and where you want to go. This proposal outlines our recommended approach, the investment required, and the outcomes you can expect.`

  const whatWeHeardLines = gs?.whatWeHeard
    ? gs.whatWeHeard.split('\n').filter((l) => l.trim())
    : data.discoveryNotes
    ? data.discoveryNotes.split('\n').filter((l) => l.trim())
    : ['Discovery notes will appear here.']

  const opportunity =
    gs?.theOpportunity ||
    `Based on our conversation, ${data.companyName || 'your business'} has a clear opportunity to drive meaningful results by addressing the challenges outlined above.`

  const whatWePropose = gs?.whatWePropose || data.scope || '[TO FILL]'

  const businessCase =
    gs?.businessCase ||
    `Investing in this engagement will deliver compounding returns for ${data.companyName || 'your organisation'}. The work outlined above directly addresses the constraints on growth identified in our discovery conversation.`

  const investmentNote = gs?.investment || null

  const nextStepsLines = gs?.nextSteps
    ? gs.nextSteps.split('\n').filter((l) => l.trim())
    : data.timeline
    ? data.timeline.split('\n').filter((l) => l.trim())
    : [
        'Review this proposal and share with your team',
        'Schedule a follow-up call to answer any questions',
        'Sign the agreement and get started',
      ]

  // ── One-pager: landscape, single page ─────────────────────────────────────
  if (data.onePagerMode) {
    const valueSummary =
      gs?.executiveSummary ||
      `Thank you for taking the time to meet with ${data.myCompanyName || 'us'}. Following our discovery conversation${data.clientName ? ` with ${data.clientName}` : ''}, we have a clear picture of where ${data.companyName || 'your organisation'} is today and where you want to go.`

    return (
      <Document>
        <Page size="A4" orientation="landscape" style={styles.pageLandscape}>

          {/* Header strip */}
          <View style={styles.lsHeaderRow}>
            <View style={styles.lsLogoWrap}>
              {data.logoUrl ? <Image src={data.logoUrl} style={styles.lsLogo} /> : <View />}
              <View>
                <Text style={styles.lsPreparedFor}>Proposal prepared for</Text>
                <Text style={styles.lsClientName}>{data.companyName || 'Your Client'}</Text>
                {data.clientName ? (
                  <Text style={styles.lsAttn}>
                    Attn: {data.clientName}{data.attendeeNames ? ` · ${data.attendeeNames}` : ''}
                  </Text>
                ) : null}
              </View>
            </View>
            <View style={styles.lsRight}>
              {data.myCompanyName ? <Text style={styles.lsMyCompany}>{data.myCompanyName}</Text> : null}
              <Text style={styles.lsDate}>{today}</Text>
            </View>
          </View>

          {/* Two-column body */}
          <View style={styles.lsBody}>

            {/* Left: value summary + next steps */}
            <View style={styles.lsLeftCol}>
              <View style={styles.sectionSm}>
                <SectionHeader title="Value Summary" small styles={styles} />
                <View style={styles.sectionBodySm}>
                  <BodyText text={valueSummary} small styles={styles} />
                </View>
              </View>

              <View style={styles.sectionSm}>
                <SectionHeader title="Next Steps" small styles={styles} />
                <View style={styles.sectionBodySm}>
                  <StepList lines={nextStepsLines} small styles={styles} />
                </View>
              </View>
            </View>

            {/* Right: pricing tiers */}
            <View style={styles.lsRightCol}>
              <View style={styles.sectionSm}>
                <SectionHeader title="Investment" small styles={styles} />
                <View style={styles.sectionBodySm}>
                  {investmentNote ? (
                    <BodyText text={investmentNote} small styles={styles} />
                  ) : (
                    <TierCards tiers={tiers} brandColor={data.brandColor} small styles={styles} />
                  )}
                </View>
              </View>
            </View>

          </View>
        </Page>
      </Document>
    )
  }

  // ── Full proposal: portrait ────────────────────────────────────────────────
  return (
    <Document>
      <Page size="A4" style={styles.page}>

        {/* Header */}
        <View style={styles.headerRow}>
          {data.logoUrl ? <Image src={data.logoUrl} style={styles.logo} /> : <View />}
          {data.myCompanyName ? <Text style={styles.myCompanyName}>{data.myCompanyName}</Text> : <View />}
        </View>
        <View style={styles.headerDivider}>
          <Text style={styles.preparedFor}>Proposal prepared for</Text>
          <Text style={styles.clientName}>{data.companyName || 'Your Client'}</Text>
          {data.clientName ? (
            <Text style={styles.attn}>
              Attn: {data.clientName}{data.attendeeNames ? ` · ${data.attendeeNames}` : ''}
            </Text>
          ) : null}
          <Text style={styles.dateText}>{today}</Text>
        </View>

        <View style={styles.section}>
          <SectionHeader title="Executive Summary" styles={styles} />
          <View style={styles.sectionBody}>
            <BodyText text={execSummary} styles={styles} />
          </View>
        </View>

        <View style={styles.section}>
          <SectionHeader title="What We Heard" styles={styles} />
          <View style={styles.sectionBody}>
            {whatWeHeardLines.map((line, i) => (
              <View key={i} style={styles.bulletRow}>
                <Text style={styles.bulletDot}>•</Text>
                <Text style={styles.bulletText}>{line.replace(/^[•\-]\s*/, '')}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <SectionHeader title="The Opportunity" styles={styles} />
          <View style={styles.sectionBody}>
            <BodyText text={opportunity} styles={styles} />
          </View>
        </View>

        <View style={styles.section}>
          <SectionHeader title="What We Propose" styles={styles} />
          <View style={styles.sectionBody}>
            {whatWePropose.split('\n').filter((l) => l.trim()).map((line, i) => (
              <BodyText key={i} text={line} styles={styles} />
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <SectionHeader title="Business Case" styles={styles} />
          <View style={styles.sectionBody}>
            <BodyText text={businessCase} styles={styles} />
          </View>
        </View>

        <View style={styles.section}>
          <SectionHeader title="Investment" styles={styles} />
          <View style={styles.sectionBody}>
            {investmentNote ? (
              <BodyText text={investmentNote} styles={styles} />
            ) : (
              <TierCards tiers={tiers} brandColor={data.brandColor} styles={styles} />
            )}
          </View>
        </View>

        <View style={styles.section}>
          <SectionHeader title="Next Steps" styles={styles} />
          <View style={styles.sectionBody}>
            <StepList lines={nextStepsLines} styles={styles} />
          </View>
        </View>

      </Page>
    </Document>
  )
}
