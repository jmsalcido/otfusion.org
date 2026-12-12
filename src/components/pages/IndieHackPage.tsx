import { useEffect, useState } from 'react'
import { useLocale } from '../../i18n/LocaleContext'
import { applySeo } from '../../lib/seo'
import { parseProjects, projectDate, totalRevenue, type Project } from '../../lib/projects'
import { Icon } from '../common/Icon'

const PROJECTS_ENDPOINT = 'https://backend.otfusion.org/webhook/otf/projects'
const SEO_IMAGE_URL =
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80&sat=-100'

const ProjectTable = ({ projects, active }: { projects: Project[]; active: boolean }) => {
  const {
    locale,
    t: { indieHack: copy }
  } = useLocale()
  const total = totalRevenue(projects)
  const money = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'USD',
    currencyDisplay: 'narrowSymbol',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  })
  const amounts = ({ mrr, oneTime }: Pick<Project, 'mrr' | 'oneTime'>) => (
    <>
      <td>
        <span className="amount-label">{copy.mrr}</span>
        {money.format(mrr)}
      </td>
      <td>
        <span className="amount-label">{copy.oneTime}</span>
        {money.format(oneTime)}
      </td>
    </>
  )
  return (
    <table>
      <caption className="sr-only">
        {copy.title} · {active ? copy.active : copy.inactive}
      </caption>
      <thead>
        <tr>
          <th scope="col">{copy.project}</th>
          <th scope="col">{copy.created}</th>
          <th scope="col">{copy.mrr}</th>
          <th scope="col">{copy.oneTime}</th>
        </tr>
      </thead>
      <tbody>
        {projects.map((project) => {
          const date = projectDate(project.created, locale)
          const name = project.name || copy.untitled
          const description = Object.hasOwn(copy.descriptions, project.description)
            ? copy.descriptions[project.description]
            : project.description
          return (
            <tr key={project.id}>
              <td>
                {project.url ? (
                  <a href={project.url} target="_blank" rel="noreferrer">
                    {name}
                    <Icon name="external" size={17} />
                  </a>
                ) : (
                  <strong>{name}</strong>
                )}
                <p>{description || copy.descriptionFallback}</p>
              </td>
              <td>
                <span className="sr-only">{copy.created} </span>
                {date ? <time dateTime={project.created}>{date}</time> : copy.dateUnavailable}
              </td>
              {amounts(project)}
            </tr>
          )
        })}
      </tbody>
      <tfoot>
        <tr>
          <td colSpan={2}>{active ? copy.activeTotal : copy.inactiveTotal}</td>
          {amounts(total)}
        </tr>
      </tfoot>
    </table>
  )
}

const ProjectList = ({ projects }: { projects: Project[] }) => {
  const {
    t: { indieHack: copy }
  } = useLocale()
  const [active, setActive] = useState(() => projects.some((project) => project.active))
  const current = projects.filter((project) => project.active === active)
  return (
    <>
      <div className="tabs" role="group" aria-label={copy.title}>
        {[true, false].map((group) => (
          <button
            key={String(group)}
            type="button"
            aria-pressed={group === active}
            onClick={() => setActive(group)}
          >
            {group ? copy.active : copy.inactive}
            <span>{group === active ? current.length : projects.length - current.length}</span>
          </button>
        ))}
      </div>
      {current.length ? (
        <ProjectTable projects={current} active={active} />
      ) : (
        <p className="notice" role="status">
          {copy.emptyGroup}
        </p>
      )}
    </>
  )
}

export const IndieHackPage = () => {
  const {
    locale,
    t: { indieHack: copy }
  } = useLocale()
  const [projects, setProjects] = useState<Project[]>([])
  const [status, setStatus] = useState<'loading' | 'error' | 'success'>('loading')

  useEffect(() => {
    applySeo({
      title: `${copy.title} | José M. Salcido`,
      description: copy.description,
      url: 'https://www.otfusion.org/indie-hack',
      image: SEO_IMAGE_URL,
      lang: locale
    })
  }, [locale, copy])

  useEffect(() => {
    if (status !== 'loading') return
    const controller = new AbortController()
    const load = async () => {
      try {
        const response = await fetch(PROJECTS_ENDPOINT, {
          signal: controller.signal,
          headers: { Accept: 'application/json' }
        })
        if (!response.ok) throw new Error('Project request failed')
        const data = parseProjects(await response.json())
        if (!controller.signal.aborted) {
          setProjects(data)
          setStatus('success')
        }
      } catch {
        if (!controller.signal.aborted) setStatus('error')
      }
    }
    void load()
    return () => controller.abort()
  }, [status])
  return (
    <section id="indie" className="wrap area">
      <hr aria-hidden="true" />
      <h1>
        {copy.title}
        <em>.</em>
      </h1>
      <p className="explain">{copy.description}</p>
      {status === 'loading' && (
        <p className="notice" role="status">
          {copy.loading}
        </p>
      )}
      {status === 'error' && (
        <div className="notice">
          <p role="alert">{copy.error}</p>
          <button type="button" className="quiet" onClick={() => setStatus('loading')}>
            {copy.retry}
            <Icon name="arrow" />
          </button>
        </div>
      )}
      {status === 'success' &&
        (projects.length ? (
          <ProjectList projects={projects} />
        ) : (
          <p role="status" className="notice">
            {copy.empty}
          </p>
        ))}
    </section>
  )
}
