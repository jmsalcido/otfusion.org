const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '')

function dollars(value: unknown) {
  const amount = typeof value === 'number' ? value : Number(text(value).replace(/[$,]/g, ''))
  return Number.isFinite(amount) ? amount : 0
}

function projectLink(value: unknown) {
  try {
    const url = new URL(text(value))
    return ['https:', 'http:'].includes(url.protocol) ? url.href : null
  } catch {
    return null
  }
}

export function parseProjects(payload: unknown) {
  if (!Array.isArray(payload)) throw new Error('Invalid project list')
  return payload.map((value: unknown, index) => {
    if (!value || typeof value !== 'object') throw new Error('Invalid project')
    const row = value as Record<string, unknown>
    return {
      id: text(row.UUID) || `project-${index}`,
      name: text(row['Project Name']),
      description: text(row.Description),
      active: row.Alive === true,
      // Support the original feed key until all producers use MRR.
      mrr: dollars(row.MRR ?? row.MMR),
      oneTime: dollars(row['One Time Payments']),
      created: text(row['Creation Date']),
      url: projectLink(row.URL)
    }
  })
}

export type Project = ReturnType<typeof parseProjects>[number]

export function projectDate(value: string, locale: string) {
  const date = new Date(value)
  if (!Number.isFinite(date.getTime())) return null
  // A date-only value represents a calendar day, not midnight in the visitor's time zone.
  const calendarDay = /^\d{4}-\d{2}-\d{2}$/.test(value)
  return date.toLocaleDateString(locale, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: calendarDay ? 'UTC' : undefined
  })
}

export function totalRevenue(projects: Project[]) {
  return projects.reduce(
    (totals, project) => ({
      mrr: totals.mrr + project.mrr,
      oneTime: totals.oneTime + project.oneTime
    }),
    { mrr: 0, oneTime: 0 }
  )
}
