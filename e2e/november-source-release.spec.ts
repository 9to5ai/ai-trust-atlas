import { expect, test } from '@playwright/test'
import { novemberIncidentSource, novemberSourceQuestions, novemberSectionQuestions } from '../src/data/novemberSourceRefresh'

const cases = [
  {kind: 'instrument', id: novemberIncidentSource.id, url: novemberIncidentSource.officialUrl, prompts: novemberSourceQuestions[novemberIncidentSource.id]},
  {kind: 'provision', id: 'nist-si-incident-evidence-recovery', url: novemberIncidentSource.provisions[0].sourceUrl!, prompts: novemberSectionQuestions['nist-si-incident-evidence-recovery']},
  {kind: 'provision', id: 'far-reporting-simplification-2026', url: 'https://www.legislation.gov.au/F2026L01491/asmade/text', prompts: novemberSectionQuestions['far-reporting-simplification-2026']},
  {kind: 'provision', id: 'mit-mitigation-repository-overview', url: 'https://airisk.mit.edu/ai-risk-mitigations', prompts: novemberSectionQuestions['mit-mitigation-repository-overview']},
  {kind: 'provision', id: 'cps230-incidents', url: 'https://www.apra.gov.au/standards/cps-230', prompts: novemberSectionQuestions['cps230-incidents']},
] as const

for (const item of cases) test(`approved November sources: ${item.id} supports four roles, citations and a meeting brief`, async ({page, isMobile}) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  await page.goto(`/universe#/${item.kind}/${item.id}`)
  if (isMobile) await page.getByRole('button', {name: /Read details/}).click()
  const details = page.getByLabel('Selected node details')
  await expect(details).toBeVisible()
  const panel = details.getByRole('region', {name: 'Questions to ask'})
  for (const [role, label] of [['board', 'Board'], ['executive', 'Executive'], ['regulator', 'Regulator'], ['assurance', 'Internal audit & assurance']] as const) {
    await panel.getByRole('button', {name: label, exact: true}).click()
    const card = panel.locator('.leadership-question').first()
    await expect(card).toContainText(item.prompts[role])
    const disclosure = card.locator('details')
    if (!await disclosure.evaluate(element => (element as HTMLDetailsElement).open)) await card.locator('summary').click()
    await expect(card.getByRole('link').first()).toHaveAttribute('href', item.url)
    await expect(card.getByRole('link').first()).toBeVisible()
    await card.getByRole('button', {name: '+ Add to brief', exact: true}).click()
  }
  await panel.getByRole('button', {name: 'Brief · 4', exact: true}).click()
  const brief = page.getByRole('dialog', {name: 'Your meeting brief'})
  await expect(brief).toBeVisible()
  for (const prompt of Object.values(item.prompts)) await expect(brief.getByRole('heading', {name: prompt, exact: true})).toBeVisible()
  await expect(brief.getByRole('link').first()).toHaveAttribute('href', item.url)
  expect(errors).toEqual([])
})
