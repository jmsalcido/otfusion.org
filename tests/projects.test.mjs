import assert from 'node:assert/strict'
import test from 'node:test'
import { parseProjects, projectDate, totalRevenue } from '../src/lib/projects.ts'
import { translations } from '../src/i18n/translations.ts'

test('both languages label monthly recurring revenue MRR', () => {
  for (const { indieHack } of Object.values(translations)) {
    assert.equal(indieHack.mrr, 'MRR')
  }
})

test('the current key takes precedence, including zero, and the old feed still works', () => {
  const projects = parseProjects([{ MRR: 0, MMR: 8 }, { MMR: 5 }, { MRR: '$1,250.75' }])
  assert.deepEqual(
    projects.map((project) => project.mrr),
    [0, 5, 1250.75]
  )
})

test('totals keep recurring and one-time payments separate for each group', () => {
  const projects = parseProjects([
    { Alive: true, 'One Time Payments': 11 },
    { Alive: true, MMR: 8 },
    { Alive: true, MRR: 5 },
    { Alive: false, MRR: 4, 'One Time Payments': 7 }
  ])
  assert.deepEqual(totalRevenue(projects.filter((p) => p.active)), { mrr: 13, oneTime: 11 })
  assert.deepEqual(totalRevenue(projects.filter((p) => !p.active)), { mrr: 4, oneTime: 7 })
})

test('calendar dates stay on the same day west of UTC', () => {
  const original = process.env.TZ
  try {
    process.env.TZ = 'America/Hermosillo'
    assert.equal(projectDate('2026-05-01', 'en'), 'May 1, 2026')
    assert.equal(projectDate('2026-05-01T00:00:00Z', 'en'), 'Apr 30, 2026')
    assert.equal(projectDate('invalid', 'es'), null)
  } finally {
    if (original === undefined) delete process.env.TZ
    else process.env.TZ = original
  }
})
