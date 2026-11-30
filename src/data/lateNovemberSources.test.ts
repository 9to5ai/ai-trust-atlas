import { describe, expect, it } from 'vitest'
import { instruments } from './instruments'
import { requirements } from './requirements'
import { timelineEvents } from './timeline'
import { developments, filterDevelopments } from './developments'
import { audiences, briefText, questionForDevelopment } from './leadershipQuestions'
import { asdTestingSource, boeNovemberReading } from './lateNovemberSources'

describe('approved testing guidance and bibliographic report', () => {
  it('keeps voluntary testing guidance out of binding requirements and preserves publication recency', () => {
    const source = instruments.find(item => item.id === asdTestingSource.id)!
    expect(source.legalEffect).toBe('voluntary')
    expect(source.applicability).toContain('excludes securing production environments')
    expect(source.applicability).toContain('CC BY 4.0')
    expect(requirements.filter(item => item.instrumentId === source.id)).toEqual([])
    expect(timelineEvents.filter(item => item.instrumentId === source.id)).toMatchObject([{kind: 'published', date: '2026-11-12'}])
    expect(developments.filter(item => item.sourceId === source.id)).toEqual([])
  })
  it('cites the 2026 report in questions and briefs while keeping the 2025 source as background', () => {
    const background = instruments.find(item => item.id === boeNovemberReading.sourceId)!
    expect(background.published.startsWith('2025')).toBe(true)
    expect(background.lastVerified).not.toBe('2026-11-30')
    expect(filterDevelopments(7, 'all', '2026-12-04').some(item => item.id === boeNovemberReading.id)).toBe(false)
    expect(filterDevelopments(7, 'all', '2026-11-30').some(item => item.id === boeNovemberReading.id)).toBe(true)
    const questions = audiences.map(audience => questionForDevelopment(boeNovemberReading, audience)!)
    for (const question of questions) expect(question.sources).toEqual([{title: boeNovemberReading.issuer+' — '+boeNovemberReading.title, url: boeNovemberReading.url}])
    const text = briefText('Shared-service recovery', questions)
    expect(text).toContain('Development: 2026-11-26')
    expect(text).toContain(boeNovemberReading.url)
    expect(new Set(questions.map(item => item.text)).size).toBe(4)
  })
})
