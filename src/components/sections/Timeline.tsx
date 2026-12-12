import { useLocale } from '../../i18n/LocaleContext'
import { SectionHeader } from '../common/SectionHeader'

export const Timeline = () => {
  const {
    t: { timeline }
  } = useLocale()
  return (
    <section className="area" id="timeline" tabIndex={-1}>
      <div className="wrap">
        <SectionHeader title={timeline.title} description={timeline.description} />
        <div className="history">
          {timeline.entries.map((entry) => (
            <article key={entry.org}>
              <span className="period">{entry.period}</span>
              <div>
                <h3>{entry.org}</h3>
                <b>{entry.role}</b>
              </div>
              <p>{entry.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
