import { expect, test } from '@playwright/test'
import { asdTestingSource, asdTestingSourceQuestions, asdTestingSectionQuestions, boeNovemberReading, boeNovemberReadingPrompt } from '../src/data/lateNovemberSources'

const cases = [
  {kind: 'instrument', id: asdTestingSource.id, url: asdTestingSource.officialUrl, prompts: asdTestingSourceQuestions},
  {kind: 'provision', id: 'asd-testing-lifecycle', url: asdTestingSource.officialUrl, prompts: asdTestingSectionQuestions},
] as const

for (const item of cases) test(`approved late-November source: ${item.id} supports four roles, citations and a meeting brief`, async ({page, isMobile}) => {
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


for (const [role, label] of [['board', 'Board'], ['executive', 'Executive'], ['regulator', 'Regulator'], ['assurance', 'Internal audit & assurance']] as const) {
  test(`BoE reading reference: ${role} keeps report date, citation and meeting brief`, async ({page}) => {
    // Each role is a complete user journey; avoid one long four-role CI transaction.
    test.setTimeout(60_000)
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    await page.goto('/universe')
    await page.getByRole('button', {name: 'What’s new', exact: true}).first().click()
    const dialog = page.getByRole('dialog', {name: 'What’s new', exact: true})
    await dialog.getByRole('combobox').selectOption('third-party')
    await dialog.getByRole('button', {name: label, exact: true}).click()
    const card = dialog.locator('.news-card').filter({hasText: boeNovemberReading.title})
    await expect(card).toHaveCount(1)
    await expect(card.locator('time')).toHaveAttribute('datetime', '2026-11-26')
    await expect(card).toContainText('the discussion questions here are Atlas-authored')
    const question = card.locator('.leadership-question')
    await expect(question).toContainText(boeNovemberReadingPrompt.questions[role])
    await question.locator('summary').click()
    await expect(question.getByRole('link').first()).toHaveAttribute('href', boeNovemberReading.url)
    await question.getByRole('button', {name: '+ Add to brief', exact: true}).click()
    await expect(card.getByRole('link', {name: 'Original source ↗', exact: true})).toHaveAttribute('href', boeNovemberReading.url)
    await expect(card.getByRole('button', {name: /Background:.*2025/})).toBeVisible()
    await dialog.getByRole('button', {name: 'Brief · 1', exact: true}).click()
    const brief = page.getByRole('dialog', {name: 'Your meeting brief'})
    await expect(brief.getByRole('heading', {name: boeNovemberReadingPrompt.questions[role], exact: true})).toBeVisible()
    await expect(brief.getByRole('link').first()).toHaveAttribute('href', boeNovemberReading.url)
    expect(errors).toEqual([])
  })
}
