import { describe, expect, it } from 'vitest'
import { instruments } from './instruments'
import { requirements } from './requirements'
import { developments } from './developments'
import { timelineEvents } from './timeline'
import { audiences, questionForDevelopment } from './leadershipQuestions'
import { questionsForNode } from './nodeQuestions'
import { novemberIncidentSource, novemberSections, novemberDevelopments } from './novemberSourceRefresh'

describe('approved November source release boundaries', () => {
  it('keeps simplified FAR reporting distinct from unchanged accountability and Act dates', () => {
    const far = instruments.find(item => item.id === 'au-far-act')!
    expect(far).toMatchObject({ published: '2023', effective: '2024-03-15 / 2025-03-15' })
    const section = far.provisions.find(item => item.id === 'far-reporting-simplification-2026')!
    expect(section.summary).toContain('registered 12 November commenced 13 November')
    expect(section.summary).toContain('Core accountability duties and maps remain')
    expect(section.summary).toContain('whom that person reports to remains required')
  })
  it('preserves the prompt-notification duty, materiality trigger and awareness clock', () => {
    const requirement = requirements.find(item => item.id === 'req-cps230-incidents-near-misses')!
    expect(requirement.appliesFrom).toBe('2025-07-01')
    expect(requirement.summary).toContain('as soon as possible')
    expect(requirement.summary).toContain('72 hours after awareness')
    expect(requirement.summary).toContain('determined likely to materially affect')
    expect(requirement.summary).toContain('CPS 234')
    const section = instruments.find(item => item.id === 'apra-cps-230')!.provisions.find(item => item.id === 'cps230-incidents')!
    expect(section.summary).toContain('24 hours for a critical-operation disruption outside tolerance')
  })
  it('separates voluntary practices and draft tools from new legal requirements and duplicate events', () => {
    const nist = instruments.find(item => item.id === novemberIncidentSource.id)!
    expect(nist.legalEffect).toBe('voluntary')
    expect(requirements.filter(item => item.instrumentId === nist.id)).toEqual([])
    expect(timelineEvents.filter(item => item.instrumentId === nist.id)).toMatchObject([{ kind: 'published', date: '2026-10-16' }])
    const fria = developments.find(item => item.id === 'eu-fria-draft-template-20261116')!
    expect(fria.summary).toContain('15 January 2027')
    expect(fria.summary).toContain('4 December 2026')
    expect(fria.implication).toContain('draft attachment has not been assessed')
    expect(instruments.find(item => item.id === 'nist-tevv-athlon')).toMatchObject({ published: '2026-08-07', status: 'closed-consultation' })
    expect(developments.filter(item => item.id === 'ico-agentic-evidence-consultation-20261008')).toMatchObject([{ published: '2026-10-08', status: 'Consultation closed 20 November; draft guidance' }])
  })
  it('labels expanded MIT metadata and the historical taxonomy without inventing a release day', () => {
    const mit = instruments.find(item => item.id === 'mit-ai-risk-mitigations')!
    expect(mit.published).toBe('2025-07-28')
    expect(mit.summary).toContain('2,206 mitigation records from 47')
    expect(mit.applicability).toContain('exact release day unknown')
    expect(mit.provisions.find(item => item.id === 'mit-mitigation-taxonomy')!.title).toContain('Historical draft')
    expect(developments.filter(item => item.sourceId === mit.id && item.added === '2026-11-29')).toEqual([])
  })
  it('offers original four-role questions at every added level with cited evidence', () => {
    const nodes = [
      ['instrument', novemberIncidentSource.id],
      ['provision', novemberIncidentSource.provisions[0].id],
      ...Object.values(novemberSections).flat().map(item => ['provision', item.id]),
    ] as const
    const prompts = audiences.flatMap(role => [
      ...nodes.map(([kind, id]) => questionsForNode(kind as 'instrument' | 'provision', id, role)[0]),
      ...novemberDevelopments.map(item => questionForDevelopment(item, role)!),
    ])
    for (const prompt of prompts) {
      expect(prompt.text.length).toBeGreaterThan(20)
      expect(prompt.sources[0].url).toMatch(/^https:/)
    }
    expect(new Set(prompts.map(item => item.text)).size).toBe(prompts.length)
  })
})
