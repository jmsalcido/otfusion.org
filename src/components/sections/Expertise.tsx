import { useLocale } from '../../i18n/LocaleContext'
import { SectionHeader } from '../common/SectionHeader'
import { Icon } from '../common/Icon'

export const Expertise = () => {
  const {
    t: { expertise }
  } = useLocale()
  return (
    <section className="area" id="expertise" tabIndex={-1}>
      <div className="wrap">
        <SectionHeader title={expertise.title} />
        <div className="offers">
          {expertise.items.map((item, index) => (
            <article key={index}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <details>
                <summary>
                  {expertise.details}
                  <span className="sr-only"> {item.title}</span>
                  <Icon name="plus" />
                </summary>
                <ul>
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </details>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
